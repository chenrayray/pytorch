# Preparation Before Adaptation

This document describes preparation before adaptation, covering how to determine the operator name, input parameters/return values, and semantics, how to choose the adaptation method using aclnn or aclop operators, and how to complete environment preparation. It applies to developers who perform OpPlugin operator adaptation.

- Refer to the native PyTorch [ATen IR Definition](https://github.com/pytorch/pytorch/tree/main/aten/src/ATen/native#readme) to clarify the operator name, input parameters/return values, semantics, and other information.

- Select the operator adaptation method: prioritize `aclnn` operators (stored in `op_plugin/ops/opapi`). For compatibility requirements, you can use `aclop` operators (stored in `op_plugin/ops/aclops`).

## Environment Setup

1. Follow [Building from Source](../../../installation_guide/building_from_source.md) to check out the target TorchNPU branch and set up compatible CANN and PyTorch installations. The `version.txt` file at the repository root lists the TorchNPU versions the branch can build.

2. From the TorchNPU repository root, initialize the OpPlugin submodule at the revision recorded by the branch. If you already have that revision, go directly to `third_party/op-plugin`.

    ```bash
    git submodule update --init third_party/op-plugin
    cd third_party/op-plugin
    ```

3. Check that both the operator and derivative configurations list your target PyTorch version. The command prints the tag for YAML and JSON (`TARGET_TAG`) and the corresponding C++ version macro (`TARGET_MACRO`).

    ```bash
    python - <<'PY'
    from pathlib import Path

    import torch
    import yaml

    major, minor = torch.__version__.split(".")[:2]
    tag = f"v{major}.{minor}"
    for name in ("op_plugin_functions.yaml", "derivatives.yaml"):
        path = Path("op_plugin/config") / name
        with path.open(encoding="utf-8") as f:
            if tag not in yaml.safe_load(f)["all_version"]:
                raise SystemExit(f"{path}: {tag} is missing from all_version")
    print(f"TARGET_TAG={tag}")
    print(f"TARGET_MACRO=V{major}R{minor}")
    PY
    ```

    If either list lacks the tag, check the PyTorch installation, TorchNPU branch, and OpPlugin revision. This check only confirms that the version appears in both lists. Each operator has its own constraints.

4. Look up the target interface in the [CANN Operator Library](https://gitcode.com/cann/docs/blob/master/docs/en/ops-lib/0_README.md). Check that the operator is available for your CANN version and hardware.
