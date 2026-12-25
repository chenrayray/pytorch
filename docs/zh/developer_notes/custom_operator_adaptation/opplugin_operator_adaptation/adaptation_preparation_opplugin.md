# 适配前准备

本文档介绍适配前准备，涵盖明确算子名称、入参/返回值与语义，选择aclnn算子或aclop算子的适配方式并完成环境准备，适用于进行OpPlugin算子适配的开发者。

- 参考PyTorch原生[ATen IR定义](https://github.com/pytorch/pytorch/tree/main/aten/src/ATen/native#readme)，明确算子名称、入参/返回值、语义等信息。

- 选择算子适配方式：优先选择aclnn算子（存于op_plugin/ops/opapi），兼容需求可选aclop算子（存于op_plugin/ops/aclops）。

## 环境准备

1. 参考[源码编译](../../../installation_guide/references/building_from_source.md)获取目标分支的TorchNPU源码，准备配套的CANN和PyTorch环境。该分支可构建的TorchNPU版本见仓库根目录的`version.txt`。

2. 在TorchNPU仓库根目录初始化该分支引用的OpPlugin子模块。若已获取配套源码，直接进入`third_party/op-plugin`目录。

    ```bash
    git submodule update --init third_party/op-plugin
    cd third_party/op-plugin
    ```

3. 在OpPlugin子模块根目录下，将以下代码保存为`check_op_plugin_version.py`。该脚本检查算子声明和前反向绑定的版本清单是否都包含当前PyTorch版本。

    ```python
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
    ```

    在同一目录下执行以下命令。

    ```bash
    python check_op_plugin_version.py
    ```

    检查通过后，脚本输出用于YAML和JSON的版本标识`TARGET_TAG`及对应的C++版本宏`TARGET_MACRO`。如果任一清单缺少当前版本，请核对PyTorch安装环境、TorchNPU分支及其引用的OpPlugin提交。每个算子的支持范围仍由其自身的配置和实现决定。

4. 在[CANN算子库](https://gitcode.com/cann/docs/blob/9.3.0/docs/zh/ops-lib/0_README.md)中查找目标接口，确认所用CANN版本和产品型号支持该算子。
