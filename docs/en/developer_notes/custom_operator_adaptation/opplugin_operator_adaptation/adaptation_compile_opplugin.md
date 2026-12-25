# Compilation and Verification

This document describes the compilation verification process after custom operator adaptation is complete, including the compilation and installation of the TorchNPU package and the UT test verification of newly added operator interfaces. It applies to developers who perform custom operator adaptation.

1. Follow the container instructions in [Building from Source](../../../installation_guide/references/building_from_source.md) to build and install TorchNPU. Mount your modified TorchNPU checkout and use the PyTorch version targeted by the adaptation.
2. In your test environment, go to the OpPlugin submodule root (`pytorch/third_party/op-plugin`). The commands below select the test requirements for the installed PyTorch version and use the default file if there is no version-specific file.

    ```bash
    torch_version=$(python -c "import torch; print('.'.join(torch.__version__.split('.')[:2]))") && {
        requirements="../../test/requirements_${torch_version}.txt"
        [ -f "$requirements" ] || requirements="../../test/requirements.txt"
        python -m pip install -r "$requirements"
    }
    ```

3. Add unit tests for the new interface under `test/test_custom_ops` in OpPlugin. The two `npu_reshape` tests below cover regular inputs and inputs with a zero-length dimension.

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

4. Save the example to `test/test_custom_ops/test_npu_reshape.py` in the OpPlugin source directory, and run the following command from the repository root directory:

    ```bash
    python test/test_custom_ops/test_npu_reshape.py -v
    ```

    When both use cases pass, the output contains `OK`.
