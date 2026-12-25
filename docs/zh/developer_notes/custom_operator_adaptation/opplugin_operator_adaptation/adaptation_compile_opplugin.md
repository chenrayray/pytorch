# 编译验证

本文档介绍自定义算子适配完成后的编译验证流程，包括TorchNPU包的编译安装与新增算子接口的UT测试验证，适用于进行自定义算子适配的开发者。

1. 按[源码编译](../../../installation_guide/references/building_from_source.md)中的容器方式编译并安装TorchNPU。请挂载已修改的TorchNPU源码目录，确保容器中的PyTorch版本与适配时指定的版本一致。
2. 在单元测试环境中进入OpPlugin子模块根目录（`pytorch/third_party/op-plugin`）。以下命令优先安装与当前PyTorch版本对应的测试依赖。没有专用依赖文件时，使用通用依赖文件。

    ```bash
    torch_version=$(python -c "import torch; print('.'.join(torch.__version__.split('.')[:2]))") && {
        requirements="../../test/requirements_${torch_version}.txt"
        [ -f "$requirements" ] || requirements="../../test/requirements.txt"
        python -m pip install -r "$requirements"
    }
    ```

3. 在OpPlugin的`test/test_custom_ops`目录下为新增接口编写单元测试。以下用例以`npu_reshape`为例，分别验证常规输入和含零长度维度的输入。

    ```python
    import torch
    import numpy as np
    import torch_npu

    from torch_npu.testing.testcase import TestCase, run_tests
    from torch_npu.testing.common_utils import create_common_tensor


    class TestNpuReshape(TestCase):
        def test_npu_reshape(self):
            def cpu_op_exec(input1, shape):
                output = torch.reshape(input1, shape)
                output = output.numpy()
                return output

            def npu_op_exec(input1, shape):
                output = torch_npu.npu_reshape(input1, shape)
                output = output.to("cpu")
                output = output.numpy()
                return output

            shape_format = [
                [[np.float32, 0, (8, 8)], [4, 16]],
                [[np.float16, 0, (8, 8)], [4, 16]],
                [[np.float32, 0, (2, 4, 8)], [2, 32]],
                [[np.float16, 0, (2, 4, 4, 2)], [64, 1]],
            ]

            for item in shape_format:
                cpu_input, npu_input = create_common_tensor(item[0], -100, 100)
                cpu_output = cpu_op_exec(cpu_input, item[1])
                npu_output = npu_op_exec(npu_input, item[1])
                self.assertRtolEqual(cpu_output, npu_output)

        def test_npu_reshape_boundary(self):
            def cpu_op_exec(input1, shape):
                output = torch.reshape(input1, shape)
                output = output.numpy()
                return output

            def npu_op_exec(input1, shape):
                output = torch_npu.npu_reshape(input1, shape)
                output = output.to("cpu")
                output = output.numpy()
                return output

            shape_format = [
                [[np.float32, 0, (0, 8)], [0, 8]],
                [[np.float16, 0, (4, 0)], [0, 4]],
            ]

            for item in shape_format:
                cpu_input, npu_input = create_common_tensor(item[0], -100, 100)
                cpu_output = cpu_op_exec(cpu_input, item[1])
                npu_output = npu_op_exec(npu_input, item[1])
                self.assertRtolEqual(cpu_output, npu_output)


    if __name__ == "__main__":
        run_tests()
    ```

4. 将示例保存到OpPlugin源码目录的`test/test_custom_ops/test_npu_reshape.py`，从该仓根目录执行：

    ```bash
    python test/test_custom_ops/test_npu_reshape.py -v
    ```

    两个用例均通过时，输出包含`OK`。
