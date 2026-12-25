# 调用样例

本例演示如何适配`npu_add_custom`，调用`aclnnAdd`计算`x + alpha * y`。示例中的`x`和`y`为同一NPU上形状和数据类型相同的浮点张量，`alpha`为实数。

## 适配前准备

按[适配前准备](adaptation_preparation_opplugin.md)配置环境并进入`third_party/op-plugin`目录。确认已安装的CANN提供[aclnnAdd](https://gitcode.com/cann/ops-math/blob/9.3.0/math/add/docs/aclnnAdd&aclnnInplaceAdd.md)。

本例只为一个目标版本启用算子。将下文YAML和JSON中的`TARGET_TAG`、C++中的`TARGET_MACRO`分别替换为准备步骤输出的等号右侧值。它们是文档占位符，构建系统不会自动替换。切换环境或扩充仓库版本列表不会自动扩大已填写的范围。

## 适配开发

1. 在以下两个文件的已有节点中追加条目，保留原有的`all_version`和其他算子配置。

   - 在`op_plugin/config/op_plugin_functions.yaml`的`custom`下声明前向和反向接口。

      ```yaml
      custom:
        - func: npu_add_custom(Tensor x, Tensor y, *, Scalar alpha=1) -> Tensor
          op_api: TARGET_TAG
        - func: npu_add_custom_backward(Tensor grad, Scalar alpha) -> (Tensor, Tensor)
          op_api: TARGET_TAG
      ```

   - 在`op_plugin/config/derivatives.yaml`的`backward`下绑定前向和反向接口。

      ```yaml
      backward:
      - name: npu_add_custom(Tensor x, Tensor y, *, Scalar alpha=1) -> Tensor
        x, y: npu_add_custom_backward(grad, alpha)
        version: TARGET_TAG
      ```

2. 选择一种方式实现前向接口。在`op_plugin/ops/opapi`下新建`AddCustomKernelNpuOpApi.cpp`。两种方式都需要在该文件中实现反向接口。

   - **结构化适配**。在上一步`npu_add_custom`的`op_api`同级添加`gen_opapi`，由代码生成器生成前向实现。修改后的前向条目如下。

      ```yaml
      - func: npu_add_custom(Tensor x, Tensor y, *, Scalar alpha=1) -> Tensor
        op_api: TARGET_TAG
        gen_opapi:
          out:
            size: x
            dtype: x
          exec: aclnnAdd, x, y, alpha, out
      ```

   - **通用适配**。保留第1步的配置，在C++文件中手写前向实现，使用`EXEC_NPU_CMD`调用`aclnnAdd`。

   通用适配的完整文件如下。选择结构化适配时，删除`npu_add_custom`函数，保留版本判断、头文件、命名空间和`npu_add_custom_backward`函数。

   ```cpp
   #include "op_plugin/utils/Version.h"

   #if defined(CURRENT_VERSION) && defined(TARGET_MACRO) && VERSION_BETWEEN(TARGET_MACRO, TARGET_MACRO)
   #include <ATen/ops/mul.h>
   #include "op_plugin/OpApiInterface.h"
   #include "op_plugin/utils/op_api_common.h"

   namespace op_api {
   at::Tensor npu_add_custom(const at::Tensor& x, const at::Tensor& y, const at::Scalar& alpha)
   {
       at::Tensor result = at_npu::native::OpPreparation::apply_tensor_without_format(x);
       EXEC_NPU_CMD(aclnnAdd, x, y, alpha, result);
       return result;
   }

   std::tuple<at::Tensor, at::Tensor> npu_add_custom_backward(const at::Tensor& grad, const at::Scalar& alpha)
   {
       return {grad, at::mul(grad, alpha)};
   }
   }  // namespace op_api
   #endif
   ```

3. 算子辅助适配实现。

   1. 在`codegen/templates/_op_plugin_docs.py`中添加前向接口说明。

      ```python
      _add_torch_npu_docstr(
          "npu_add_custom",
          """
      torch_npu.npu_add_custom(x, y, *, alpha=1) -> Tensor

      功能描述
      对两个张量执行自定义加法运算，支持对第二个输入张量进行系数缩放后再相加。支持FakeTensor模式。

      参数说明
      x (Tensor) - 第一个输入张量。
      y (Tensor) - 第二个输入张量，须与x的形状、数据类型和设备相同。
      alpha (float，默认值为1) - 应用于y的缩放系数，计算方式为x + alpha * y。

      示例
      >>> import torch
      >>> import torch_npu
      >>> x = torch.tensor([1.0, 2.0, 3.0]).npu()
      >>> y = torch.tensor([4.0, 5.0, 6.0]).npu()
      >>> result = torch_npu.npu_add_custom(x, y, alpha=0.5)
      >>> result
      tensor([3.0000, 4.5000, 6.0000], device='npu:0')
      """
      )
      ```

   2. 配置接口兼容性测试。以下JSON仅展示新增内容，请合并到已有配置中。

      - 本例通过白名单检查两个接口。在`test/allowlist_for_publicAPI.json`的`torch_npu`下，将前向和反向接口名追加到目标版本的数组中。若该版本没有对应的键，则新增该键。

          ```json
          {
            "torch_npu": {
              "TARGET_TAG": ["npu_add_custom", "npu_add_custom_backward"]
            }
          }
          ```

        如需将前向接口加入`torch_npu.__all__`，请在前向声明中添加`exposed: TARGET_TAG`。此时兼容性测试会自动检查前向接口，以上数组只需追加反向接口名。

      - 在`test/core_tests/torch_npu_OpApi_schema_all.json`中添加以下算子schema。编译安装后，再按下文说明补充Python接口签名。

          ```json
          {
            "func: npu_add_custom(Tensor x, Tensor y, *, Scalar alpha=1) -> Tensor": {
              "version": ["TARGET_TAG"]
            },
            "func: npu_add_custom_backward(Tensor grad, Scalar alpha) -> (Tensor, Tensor)": {
              "version": ["TARGET_TAG"]
            }
          }
          ```

   3. 在`op_plugin/python/meta/_meta_registrations.py`中为已注册的算子添加Meta实现，以支持FakeTensor模式。

      ```python
      if hasattr(torch.ops.npu, "npu_add_custom"):
          @impl(m, "npu_add_custom")
          def npu_add_custom_meta(x, y, *, alpha=1):
              return torch.empty_like(x)

          @impl(m, "npu_add_custom_backward")
          def npu_add_custom_backward_meta(grad, alpha):
              return torch.empty_like(grad), torch.empty_like(grad)
      ```

## 编译验证

1. 按[编译验证](adaptation_compile_opplugin.md)编译安装修改后的TorchNPU并安装测试依赖。回到OpPlugin子模块根目录，执行后续命令。

2. 在OpPlugin子模块根目录下，将以下代码保存为`get_op_api_signatures.py`。该脚本使用与兼容性测试相同的`inspect.signature`读取前向和反向接口的Python签名。

    ```python
    import inspect
    import json
    import torch_npu

    tag = "v" + ".".join(torch_npu.__version__.split(".")[:2])
    entries = {}
    for name in ("npu_add_custom", "npu_add_custom_backward"):
        signature = inspect.signature(getattr(torch_npu, name))
        entries[f"op_api: torch_npu.{name}{signature}"] = {"version": [tag]}
    print(json.dumps(entries, indent=2))
    ```

    在同一目录下执行以下命令。

    ```bash
    python get_op_api_signatures.py
    ```

    确认输出的版本标识与算子声明一致。核对接口签名后，将输出的JSON条目合并到`test/core_tests/torch_npu_OpApi_schema_all.json`中，再运行兼容性测试。

    ```bash
    python test/core_tests/test_compatibility.py -v
    ```

3. 在NPU上验证前向计算，并调用`backward`验证前反向绑定和两个输入的梯度。

   1. 将以下代码保存为`test/test_custom_ops/test_npu_add_custom.py`。

      ```python
      import torch
      import torch_npu
      from torch_npu.testing.testcase import TestCase, run_tests


      class TestCustomAdd(TestCase):
          def test_add_custom(self):
              x = torch.tensor([1.0, 2.0, 3.0])
              y = torch.tensor([4.0, 5.0, 6.0])
              for alpha in (1.0, 0.5):
                  output = torch_npu.npu_add_custom(x.npu(), y.npu(), alpha=alpha)
                  torch.testing.assert_close(output.cpu(), x + alpha * y)

          def test_add_custom_backward(self):
              x = torch.randn(8, 2048, device="npu", requires_grad=True)
              y = torch.randn_like(x, requires_grad=True)
              grad = torch.randn_like(x)
              alpha = 0.5
              output = torch_npu.npu_add_custom(x, y, alpha=alpha)
              output.backward(grad)
              torch.testing.assert_close(x.grad, grad)
              torch.testing.assert_close(y.grad, alpha * grad)


      if __name__ == "__main__":
          run_tests()
      ```

   2. 执行命令如下验证新增算子功能是否正常：
      > [!CAUTION]  
      >
      > 请从适配前进入的`pytorch/third_party/op-plugin`目录运行该脚本。避免使用TorchNPU仓根目录作为Python工作目录，否则可能会出现找不到torch\_npu.\_C的报错。

      ```bash
      python test/test_custom_ops/test_npu_add_custom.py -v
      ```

      打印输出如下，说明执行正确：

      ```text
      test_add_custom (__main__.TestCustomAdd.test_add_custom) ... ok
      test_add_custom_backward (__main__.TestCustomAdd.test_add_custom_backward) ... ok

      ----------------------------------------------------------------------
      Ran 2 test in 1.199s

      OK
      ```
