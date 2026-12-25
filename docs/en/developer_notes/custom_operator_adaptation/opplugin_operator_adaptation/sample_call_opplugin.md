# Call Examples

This example adapts `npu_add_custom` to compute `x + alpha * y` using `aclnnAdd`. Use floating-point tensors `x` and `y` of the same shape and dtype on the same NPU, and a real scalar `alpha`.

## Preparation Before Adaptation

Follow [Preparation](adaptation_preparation_opplugin.md) to set up your environment and enter `third_party/op-plugin`. Check that your CANN installation provides [aclnnAdd](https://gitcode.com/cann/ops-math/blob/9.3.0/math/add/docs/aclnnAdd&aclnnInplaceAdd.md).

This example enables the operator for one target version. Replace `TARGET_TAG` in the YAML and JSON and `TARGET_MACRO` in the C++ code with the respective values printed after the equals signs in the preparation step. The build does not expand these placeholders. Once set, the scope stays fixed when the environment or version lists change.

## Adaptation Development

1. Append the entries below to the existing sections in the two files. Keep the original `all_version` lists and other operators.

   - Declare the forward and backward interfaces under `custom` in `op_plugin/config/op_plugin_functions.yaml`.

      ```yaml
      custom:
        - func: npu_add_custom(Tensor x, Tensor y, *, Scalar alpha=1) -> Tensor
          op_api: TARGET_TAG
        - func: npu_add_custom_backward(Tensor grad, Scalar alpha) -> (Tensor, Tensor)
          op_api: TARGET_TAG
      ```

   - Bind the forward and backward interfaces under `backward` in `op_plugin/config/derivatives.yaml`.

      ```yaml
      backward:
      - name: npu_add_custom(Tensor x, Tensor y, *, Scalar alpha=1) -> Tensor
        x, y: npu_add_custom_backward(grad, alpha)
        version: TARGET_TAG
      ```

2. Choose one implementation for the forward pass. Create `AddCustomKernelNpuOpApi.cpp` under `op_plugin/ops/opapi`. Both approaches require a backward implementation in this file.

   - **Structured adaptation**. Add `gen_opapi` alongside `op_api` in the existing `npu_add_custom` entry to generate the forward implementation. The updated forward entry is shown below.

      ```yaml
      - func: npu_add_custom(Tensor x, Tensor y, *, Scalar alpha=1) -> Tensor
        op_api: TARGET_TAG
        gen_opapi:
          out:
            size: x
            dtype: x
          exec: aclnnAdd, x, y, alpha, out
      ```

   - **General adaptation**. Keep the configuration from step 1 and implement the forward pass in C++ using `EXEC_NPU_CMD` to call `aclnnAdd`.

   The complete C++ file for general adaptation follows. For structured adaptation, omit the `npu_add_custom` function and keep the version guard, includes, namespace, and `npu_add_custom_backward` function.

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

3. Implement auxiliary operator adaptation.

   1. Document the forward interface in `codegen/templates/_op_plugin_docs.py`.

      ```python
      _add_torch_npu_docstr(
          "npu_add_custom",
          """
      torch_npu.npu_add_custom(x, y, *, alpha=1) -> Tensor

      Function description
      Performs a custom addition operation on two tensors, supporting coefficient scaling of the second input tensor before adding. Supports FakeTensor mode.

      Parameters
      x (Tensor) - The first input tensor.
      y (Tensor) - The second input tensor, with the same shape, dtype, and device as x.
      alpha (float, default value is 1) - The scaling coefficient applied to y, computed as x + alpha * y.

      Example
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

   2. Configure the interface compatibility tests. Merge the additions shown below into the existing JSON files.

      - This example checks both interfaces through the allowlist. Under `torch_npu` in `test/allowlist_for_publicAPI.json`, append both names to the array for the target version. Add the key if it does not exist.

          ```json
          {
            "torch_npu": {
              "TARGET_TAG": ["npu_add_custom", "npu_add_custom_backward"]
            }
          }
          ```

        To include the forward interface in `torch_npu.__all__`, add `exposed: TARGET_TAG` to its declaration. The compatibility test then checks it automatically, so only the backward name needs to be added to the array above.

      - Add the operator schemas below to `test/core_tests/torch_npu_OpApi_schema_all.json`. Add the Python signatures after building and installing TorchNPU as described below.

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

   3. Add Meta implementations for the registered operators in `op_plugin/python/meta/_meta_registrations.py` to support FakeTensor mode.

      ```python
      if hasattr(torch.ops.npu, "npu_add_custom"):
          @impl(m, "npu_add_custom")
          def npu_add_custom_meta(x, y, *, alpha=1):
              return torch.empty_like(x)

          @impl(m, "npu_add_custom_backward")
          def npu_add_custom_backward_meta(grad, alpha):
              return torch.empty_like(grad), torch.empty_like(grad)
      ```

## Compilation and Verification

1. Follow [Compilation and Verification](adaptation_compile_opplugin.md) to build and install the modified TorchNPU and its test dependencies. Return to the OpPlugin submodule root for the remaining commands.

2. Read the Python signatures from the installed package using `inspect.signature`, as the compatibility test does.

    ```bash
    python - <<'PY'
    import inspect
    import json
    import torch_npu

    tag = "v" + ".".join(torch_npu.__version__.split(".")[:2])
    entries = {}
    for name in ("npu_add_custom", "npu_add_custom_backward"):
        signature = inspect.signature(getattr(torch_npu, name))
        entries[f"op_api: torch_npu.{name}{signature}"] = {"version": [tag]}
    print(json.dumps(entries, indent=2))
    PY
    ```

    Check that the printed tag matches the operator declaration and review the signatures. Merge the entries into `test/core_tests/torch_npu_OpApi_schema_all.json` and run the compatibility test.

    ```bash
    python test/core_tests/test_compatibility.py -v
    ```

3. Check the forward result on the NPU and call `backward` to verify the binding and both input gradients.

   1. Save the following code as `test/test_custom_ops/test_npu_add_custom.py`.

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

   2. Run the following command to verify that the new operator functions correctly:
      > [!CAUTION]  
      >
      > Run this script from the `pytorch/third_party/op-plugin` directory entered before adaptation. Avoid using the root directory of the TorchNPU repository as the Python working directory. Otherwise, an error may occur indicating that `torch_npu._C` cannot be found.

      ```bash
      python test/test_custom_ops/test_npu_add_custom.py -v
      ```

      The following printed output indicates successful execution:

      ```text
      test_add_custom (__main__.TestCustomAdd.test_add_custom) ... ok
      test_add_custom_backward (__main__.TestCustomAdd.test_add_custom_backward) ... ok

      ----------------------------------------------------------------------
      Ran 2 test in 1.199s

      OK
      ```
