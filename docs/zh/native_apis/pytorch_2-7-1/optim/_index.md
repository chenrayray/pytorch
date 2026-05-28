# torch.optim

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Base class

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.optim.Optimizer](torch-optim-Optimizer.md) | 是 | - |
| [torch.optim.Optimizer.add_param_group](torch-optim-Optimizer-add_param_group.md) | 是 | - |
| [torch.optim.Optimizer.load_state_dict](torch-optim-Optimizer-load_state_dict.md) | 是 | - |
| [torch.optim.Optimizer.state_dict](torch-optim-Optimizer-state_dict.md) | 是 | - |
| [torch.optim.Optimizer.step](torch-optim-Optimizer-step.md) | 是 | - |
| [torch.optim.Optimizer.zero_grad](torch-optim-Optimizer-zero_grad.md) | 是 | - |

## Algorithms

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.optim.Adadelta](torch-optim-Adadelta.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.Adadelta.add_param_group](torch-optim-Adadelta-add_param_group.md) | 是 | - |
| [torch.optim.Adadelta.load_state_dict](torch-optim-Adadelta-load_state_dict.md) | 是 | - |
| [torch.optim.Adadelta.register_load_state_dict_post_hook](torch-optim-Adadelta-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adadelta.register_load_state_dict_pre_hook](torch-optim-Adadelta-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adadelta.register_state_dict_post_hook](torch-optim-Adadelta-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adadelta.register_state_dict_pre_hook](torch-optim-Adadelta-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adadelta.register_step_post_hook](torch-optim-Adadelta-register_step_post_hook.md) | 是 | - |
| [torch.optim.Adadelta.register_step_pre_hook](torch-optim-Adadelta-register_step_pre_hook.md) | 是 | - |
| [torch.optim.Adadelta.state_dict](torch-optim-Adadelta-state_dict.md) | 是 | - |
| [torch.optim.Adadelta.step](torch-optim-Adadelta-step.md) | 否 | - |
| [torch.optim.Adadelta.zero_grad](torch-optim-Adadelta-zero_grad.md) | 是 | - |
| [torch.optim.Adagrad](torch-optim-Adagrad.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.Adagrad.add_param_group](torch-optim-Adagrad-add_param_group.md) | 是 | - |
| [torch.optim.Adagrad.load_state_dict](torch-optim-Adagrad-load_state_dict.md) | 是 | - |
| [torch.optim.Adagrad.register_load_state_dict_post_hook](torch-optim-Adagrad-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adagrad.register_load_state_dict_pre_hook](torch-optim-Adagrad-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adagrad.register_state_dict_post_hook](torch-optim-Adagrad-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adagrad.register_state_dict_pre_hook](torch-optim-Adagrad-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adagrad.register_step_post_hook](torch-optim-Adagrad-register_step_post_hook.md) | 是 | - |
| [torch.optim.Adagrad.register_step_pre_hook](torch-optim-Adagrad-register_step_pre_hook.md) | 是 | - |
| [torch.optim.Adagrad.state_dict](torch-optim-Adagrad-state_dict.md) | 是 | - |
| [torch.optim.Adagrad.step](torch-optim-Adagrad-step.md) | 是 | - |
| [torch.optim.Adagrad.zero_grad](torch-optim-Adagrad-zero_grad.md) | 是 | - |
| [torch.optim.Adam](torch-optim-Adam.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.Adam.add_param_group](torch-optim-Adam-add_param_group.md) | 是 | - |
| [torch.optim.Adam.load_state_dict](torch-optim-Adam-load_state_dict.md) | 是 | - |
| [torch.optim.Adam.register_load_state_dict_post_hook](torch-optim-Adam-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adam.register_load_state_dict_pre_hook](torch-optim-Adam-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adam.register_state_dict_post_hook](torch-optim-Adam-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adam.register_state_dict_pre_hook](torch-optim-Adam-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adam.register_step_post_hook](torch-optim-Adam-register_step_post_hook.md) | 是 | - |
| [torch.optim.Adam.register_step_pre_hook](torch-optim-Adam-register_step_pre_hook.md) | 是 | - |
| [torch.optim.Adam.state_dict](torch-optim-Adam-state_dict.md) | 是 | - |
| [torch.optim.Adam.step](torch-optim-Adam-step.md) | 否 | - |
| [torch.optim.Adam.zero_grad](torch-optim-Adam-zero_grad.md) | 是 | - |
| [torch.optim.AdamW](torch-optim-AdamW.md) | 是 | 支持bf16，fp16，fp32，complex64 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化... |
| [torch.optim.AdamW.add_param_group](torch-optim-AdamW-add_param_group.md) | 是 | - |
| [torch.optim.AdamW.load_state_dict](torch-optim-AdamW-load_state_dict.md) | 是 | - |
| [torch.optim.AdamW.register_load_state_dict_post_hook](torch-optim-AdamW-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.AdamW.register_load_state_dict_pre_hook](torch-optim-AdamW-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.AdamW.register_state_dict_post_hook](torch-optim-AdamW-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.AdamW.register_state_dict_pre_hook](torch-optim-AdamW-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.AdamW.register_step_post_hook](torch-optim-AdamW-register_step_post_hook.md) | 是 | - |
| [torch.optim.AdamW.register_step_pre_hook](torch-optim-AdamW-register_step_pre_hook.md) | 是 | - |
| [torch.optim.AdamW.state_dict](torch-optim-AdamW-state_dict.md) | 是 | - |
| [torch.optim.AdamW.step](torch-optim-AdamW-step.md) | 是 | 支持fp16，fp32 |
| [torch.optim.AdamW.zero_grad](torch-optim-AdamW-zero_grad.md) | 是 | 支持fp16，fp32 |
| [torch.optim.SparseAdam.add_param_group](torch-optim-SparseAdam-add_param_group.md) | 是 | - |
| [torch.optim.SparseAdam.load_state_dict](torch-optim-SparseAdam-load_state_dict.md) | 是 | - |
| [torch.optim.SparseAdam.register_load_state_dict_post_hook](torch-optim-SparseAdam-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.SparseAdam.register_load_state_dict_pre_hook](torch-optim-SparseAdam-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.SparseAdam.register_state_dict_post_hook](torch-optim-SparseAdam-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.SparseAdam.register_state_dict_pre_hook](torch-optim-SparseAdam-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.SparseAdam.register_step_post_hook](torch-optim-SparseAdam-register_step_post_hook.md) | 是 | - |
| [torch.optim.SparseAdam.register_step_pre_hook](torch-optim-SparseAdam-register_step_pre_hook.md) | 是 | - |
| [torch.optim.Adamax](torch-optim-Adamax.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.Adamax.add_param_group](torch-optim-Adamax-add_param_group.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Adamax.load_state_dict](torch-optim-Adamax-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Adamax.register_load_state_dict_post_hook](torch-optim-Adamax-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adamax.register_load_state_dict_pre_hook](torch-optim-Adamax-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adamax.register_state_dict_post_hook](torch-optim-Adamax-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Adamax.register_state_dict_pre_hook](torch-optim-Adamax-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Adamax.register_step_post_hook](torch-optim-Adamax-register_step_post_hook.md) | 是 | - |
| [torch.optim.Adamax.register_step_pre_hook](torch-optim-Adamax-register_step_pre_hook.md) | 是 | - |
| [torch.optim.Adamax.state_dict](torch-optim-Adamax-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Adamax.step](torch-optim-Adamax-step.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Adamax.zero_grad](torch-optim-Adamax-zero_grad.md) | 是 | 支持fp16，fp32 |
| [torch.optim.ASGD](torch-optim-ASGD.md) | 是 | 支持fp16，fp32 |
| [torch.optim.ASGD.add_param_group](torch-optim-ASGD-add_param_group.md) | 是 | 支持fp16，fp32 |
| [torch.optim.ASGD.load_state_dict](torch-optim-ASGD-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.ASGD.register_load_state_dict_post_hook](torch-optim-ASGD-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.ASGD.register_load_state_dict_pre_hook](torch-optim-ASGD-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.ASGD.register_state_dict_post_hook](torch-optim-ASGD-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.ASGD.register_state_dict_pre_hook](torch-optim-ASGD-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.ASGD.register_step_post_hook](torch-optim-ASGD-register_step_post_hook.md) | 是 | - |
| [torch.optim.ASGD.register_step_pre_hook](torch-optim-ASGD-register_step_pre_hook.md) | 是 | - |
| [torch.optim.ASGD.state_dict](torch-optim-ASGD-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.ASGD.step](torch-optim-ASGD-step.md) | 是 | 支持fp16，fp32 |
| [torch.optim.ASGD.zero_grad](torch-optim-ASGD-zero_grad.md) | 是 | 支持fp16，fp32 |
| [torch.optim.LBFGS](torch-optim-LBFGS.md) | 是 | - |
| [torch.optim.LBFGS.add_param_group](torch-optim-LBFGS-add_param_group.md) | 是 | - |
| [torch.optim.LBFGS.load_state_dict](torch-optim-LBFGS-load_state_dict.md) | 是 | - |
| [torch.optim.LBFGS.register_load_state_dict_post_hook](torch-optim-LBFGS-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.LBFGS.register_load_state_dict_pre_hook](torch-optim-LBFGS-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.LBFGS.register_state_dict_post_hook](torch-optim-LBFGS-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.LBFGS.register_state_dict_pre_hook](torch-optim-LBFGS-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.LBFGS.register_step_post_hook](torch-optim-LBFGS-register_step_post_hook.md) | 是 | - |
| [torch.optim.LBFGS.register_step_pre_hook](torch-optim-LBFGS-register_step_pre_hook.md) | 是 | - |
| [torch.optim.LBFGS.state_dict](torch-optim-LBFGS-state_dict.md) | 是 | - |
| [torch.optim.LBFGS.step](torch-optim-LBFGS-step.md) | 否 | - |
| [torch.optim.LBFGS.zero_grad](torch-optim-LBFGS-zero_grad.md) | 是 | - |
| [torch.optim.NAdam](torch-optim-NAdam.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.NAdam.add_param_group](torch-optim-NAdam-add_param_group.md) | 是 | 支持fp16，fp32 |
| [torch.optim.NAdam.load_state_dict](torch-optim-NAdam-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.NAdam.register_load_state_dict_post_hook](torch-optim-NAdam-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.NAdam.register_load_state_dict_pre_hook](torch-optim-NAdam-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.NAdam.register_state_dict_post_hook](torch-optim-NAdam-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.NAdam.register_state_dict_pre_hook](torch-optim-NAdam-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.NAdam.register_step_post_hook](torch-optim-NAdam-register_step_post_hook.md) | 是 | - |
| [torch.optim.NAdam.register_step_pre_hook](torch-optim-NAdam-register_step_pre_hook.md) | 是 | - |
| [torch.optim.NAdam.state_dict](torch-optim-NAdam-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.NAdam.step](torch-optim-NAdam-step.md) | 是 | 支持fp16，fp32 |
| [torch.optim.NAdam.zero_grad](torch-optim-NAdam-zero_grad.md) | 是 | 支持fp16，fp32 |
| [torch.optim.RAdam](torch-optim-RAdam.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.RAdam.add_param_group](torch-optim-RAdam-add_param_group.md) | 是 | 支持fp16，fp32 |
| [torch.optim.RAdam.load_state_dict](torch-optim-RAdam-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.RAdam.register_load_state_dict_post_hook](torch-optim-RAdam-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.RAdam.register_load_state_dict_pre_hook](torch-optim-RAdam-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.RAdam.register_state_dict_post_hook](torch-optim-RAdam-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.RAdam.register_state_dict_pre_hook](torch-optim-RAdam-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.RAdam.register_step_post_hook](torch-optim-RAdam-register_step_post_hook.md) | 是 | - |
| [torch.optim.RAdam.register_step_pre_hook](torch-optim-RAdam-register_step_pre_hook.md) | 是 | - |
| [torch.optim.RAdam.state_dict](torch-optim-RAdam-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.RAdam.step](torch-optim-RAdam-step.md) | 是 | 支持fp16，fp32 |
| [torch.optim.RAdam.zero_grad](torch-optim-RAdam-zero_grad.md) | 是 | 支持fp16，fp32 |
| [torch.optim.RMSprop](torch-optim-RMSprop.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.RMSprop.add_param_group](torch-optim-RMSprop-add_param_group.md) | 是 | - |
| [torch.optim.RMSprop.load_state_dict](torch-optim-RMSprop-load_state_dict.md) | 是 | - |
| [torch.optim.RMSprop.register_load_state_dict_post_hook](torch-optim-RMSprop-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.RMSprop.register_load_state_dict_pre_hook](torch-optim-RMSprop-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.RMSprop.register_state_dict_post_hook](torch-optim-RMSprop-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.RMSprop.register_state_dict_pre_hook](torch-optim-RMSprop-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.RMSprop.register_step_post_hook](torch-optim-RMSprop-register_step_post_hook.md) | 是 | - |
| [torch.optim.RMSprop.register_step_pre_hook](torch-optim-RMSprop-register_step_pre_hook.md) | 是 | - |
| [torch.optim.RMSprop.state_dict](torch-optim-RMSprop-state_dict.md) | 是 | - |
| [torch.optim.RMSprop.step](torch-optim-RMSprop-step.md) | 是 | - |
| [torch.optim.RMSprop.zero_grad](torch-optim-RMSprop-zero_grad.md) | 是 | - |
| [torch.optim.Rprop](torch-optim-Rprop.md) | 是 | - |
| [torch.optim.Rprop.add_param_group](torch-optim-Rprop-add_param_group.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Rprop.load_state_dict](torch-optim-Rprop-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Rprop.register_load_state_dict_post_hook](torch-optim-Rprop-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Rprop.register_load_state_dict_pre_hook](torch-optim-Rprop-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Rprop.register_state_dict_post_hook](torch-optim-Rprop-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.Rprop.register_state_dict_pre_hook](torch-optim-Rprop-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.Rprop.register_step_post_hook](torch-optim-Rprop-register_step_post_hook.md) | 是 | - |
| [torch.optim.Rprop.register_step_pre_hook](torch-optim-Rprop-register_step_pre_hook.md) | 是 | - |
| [torch.optim.Rprop.state_dict](torch-optim-Rprop-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Rprop.step](torch-optim-Rprop-step.md) | 是 | 支持fp16，fp32 |
| [torch.optim.Rprop.zero_grad](torch-optim-Rprop-zero_grad.md) | 是 | 支持fp16，fp32 |
| [torch.optim.SGD](torch-optim-SGD.md) | 是 | 支持bf16，fp16，fp32 优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于... |
| [torch.optim.SGD.add_param_group](torch-optim-SGD-add_param_group.md) | 是 | 支持fp16，fp32 |
| [torch.optim.SGD.load_state_dict](torch-optim-SGD-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.SGD.register_load_state_dict_post_hook](torch-optim-SGD-register_load_state_dict_post_hook.md) | 是 | - |
| [torch.optim.SGD.register_load_state_dict_pre_hook](torch-optim-SGD-register_load_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.SGD.register_state_dict_post_hook](torch-optim-SGD-register_state_dict_post_hook.md) | 是 | - |
| [torch.optim.SGD.register_state_dict_pre_hook](torch-optim-SGD-register_state_dict_pre_hook.md) | 是 | - |
| [torch.optim.SGD.register_step_post_hook](torch-optim-SGD-register_step_post_hook.md) | 是 | - |
| [torch.optim.SGD.register_step_pre_hook](torch-optim-SGD-register_step_pre_hook.md) | 是 | - |
| [torch.optim.SGD.state_dict](torch-optim-SGD-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.SGD.step](torch-optim-SGD-step.md) | 是 | 支持fp16，fp32 |
| [torch.optim.SGD.zero_grad](torch-optim-SGD-zero_grad.md) | 是 | 支持fp16，fp32 |

## How to adjust learning rate

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.optim.lr_scheduler.LambdaLR](torch-optim-lr_scheduler-LambdaLR.md) | 是 | - |
| [torch.optim.lr_scheduler.LambdaLR.get_last_lr](torch-optim-lr_scheduler-LambdaLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.LambdaLR.load_state_dict](torch-optim-lr_scheduler-LambdaLR-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.LambdaLR.state_dict](torch-optim-lr_scheduler-LambdaLR-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.MultiplicativeLR](torch-optim-lr_scheduler-MultiplicativeLR.md) | 是 | - |
| [torch.optim.lr_scheduler.MultiplicativeLR.get_last_lr](torch-optim-lr_scheduler-MultiplicativeLR-get_last_lr.md) | 是 | 支持fp32 |
| [torch.optim.lr_scheduler.MultiplicativeLR.load_state_dict](torch-optim-lr_scheduler-MultiplicativeLR-load_state_dict.md) | 是 | 支持fp32 |
| [torch.optim.lr_scheduler.MultiplicativeLR.state_dict](torch-optim-lr_scheduler-MultiplicativeLR-state_dict.md) | 是 | 支持fp32 |
| [torch.optim.lr_scheduler.StepLR](torch-optim-lr_scheduler-StepLR.md) | 是 | - |
| [torch.optim.lr_scheduler.StepLR.get_last_lr](torch-optim-lr_scheduler-StepLR-get_last_lr.md) | 是 | 支持fp16，fp32 |
| [torch.optim.lr_scheduler.StepLR.load_state_dict](torch-optim-lr_scheduler-StepLR-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.lr_scheduler.StepLR.state_dict](torch-optim-lr_scheduler-StepLR-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.lr_scheduler.MultiStepLR](torch-optim-lr_scheduler-MultiStepLR.md) | 是 | - |
| [torch.optim.lr_scheduler.MultiStepLR.get_last_lr](torch-optim-lr_scheduler-MultiStepLR-get_last_lr.md) | 是 | 支持fp16，fp32 |
| [torch.optim.lr_scheduler.MultiStepLR.load_state_dict](torch-optim-lr_scheduler-MultiStepLR-load_state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.lr_scheduler.MultiStepLR.state_dict](torch-optim-lr_scheduler-MultiStepLR-state_dict.md) | 是 | 支持fp16，fp32 |
| [torch.optim.lr_scheduler.ConstantLR](torch-optim-lr_scheduler-ConstantLR.md) | 是 | - |
| [torch.optim.lr_scheduler.ConstantLR.get_last_lr](torch-optim-lr_scheduler-ConstantLR-get_last_lr.md) | 是 | 支持fp32 |
| [torch.optim.lr_scheduler.ConstantLR.load_state_dict](torch-optim-lr_scheduler-ConstantLR-load_state_dict.md) | 是 | 支持fp32 |
| [torch.optim.lr_scheduler.ConstantLR.state_dict](torch-optim-lr_scheduler-ConstantLR-state_dict.md) | 是 | 支持fp32 |
| [torch.optim.lr_scheduler.LinearLR](torch-optim-lr_scheduler-LinearLR.md) | 是 | - |
| [torch.optim.lr_scheduler.LinearLR.get_last_lr](torch-optim-lr_scheduler-LinearLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.LinearLR.load_state_dict](torch-optim-lr_scheduler-LinearLR-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.LinearLR.state_dict](torch-optim-lr_scheduler-LinearLR-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.ExponentialLR](torch-optim-lr_scheduler-ExponentialLR.md) | 是 | - |
| [torch.optim.lr_scheduler.ExponentialLR.get_last_lr](torch-optim-lr_scheduler-ExponentialLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.ExponentialLR.load_state_dict](torch-optim-lr_scheduler-ExponentialLR-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.ExponentialLR.state_dict](torch-optim-lr_scheduler-ExponentialLR-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.PolynomialLR](torch-optim-lr_scheduler-PolynomialLR.md) | 是 | - |
| [torch.optim.lr_scheduler.PolynomialLR.get_last_lr](torch-optim-lr_scheduler-PolynomialLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.PolynomialLR.load_state_dict](torch-optim-lr_scheduler-PolynomialLR-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.PolynomialLR.state_dict](torch-optim-lr_scheduler-PolynomialLR-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingLR](torch-optim-lr_scheduler-CosineAnnealingLR.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingLR.get_last_lr](torch-optim-lr_scheduler-CosineAnnealingLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingLR.load_state_dict](torch-optim-lr_scheduler-CosineAnnealingLR-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingLR.state_dict](torch-optim-lr_scheduler-CosineAnnealingLR-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.ChainedScheduler](torch-optim-lr_scheduler-ChainedScheduler.md) | 是 | - |
| [torch.optim.lr_scheduler.ChainedScheduler.get_last_lr](torch-optim-lr_scheduler-ChainedScheduler-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.ChainedScheduler.load_state_dict](torch-optim-lr_scheduler-ChainedScheduler-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.ChainedScheduler.state_dict](torch-optim-lr_scheduler-ChainedScheduler-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.SequentialLR](torch-optim-lr_scheduler-SequentialLR.md) | 是 | - |
| [torch.optim.lr_scheduler.SequentialLR.get_last_lr](torch-optim-lr_scheduler-SequentialLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.SequentialLR.load_state_dict](torch-optim-lr_scheduler-SequentialLR-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.SequentialLR.state_dict](torch-optim-lr_scheduler-SequentialLR-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.ReduceLROnPlateau](torch-optim-lr_scheduler-ReduceLROnPlateau.md) | 是 | - |
| [torch.optim.lr_scheduler.CyclicLR](torch-optim-lr_scheduler-CyclicLR.md) | 是 | - |
| [torch.optim.lr_scheduler.CyclicLR.get_last_lr](torch-optim-lr_scheduler-CyclicLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.CyclicLR.get_lr](torch-optim-lr_scheduler-CyclicLR-get_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.OneCycleLR](torch-optim-lr_scheduler-OneCycleLR.md) | 是 | - |
| [torch.optim.lr_scheduler.OneCycleLR.get_last_lr](torch-optim-lr_scheduler-OneCycleLR-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.OneCycleLR.load_state_dict](torch-optim-lr_scheduler-OneCycleLR-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.OneCycleLR.state_dict](torch-optim-lr_scheduler-OneCycleLR-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingWarmRestarts](torch-optim-lr_scheduler-CosineAnnealingWarmRestarts.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingWarmRestarts.get_last_lr](torch-optim-lr_scheduler-CosineAnnealingWarmRestarts-get_last_lr.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingWarmRestarts.load_state_dict](torch-optim-lr_scheduler-CosineAnnealingWarmRestarts-load_state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingWarmRestarts.state_dict](torch-optim-lr_scheduler-CosineAnnealingWarmRestarts-state_dict.md) | 是 | - |
| [torch.optim.lr_scheduler.CosineAnnealingWarmRestarts.step](torch-optim-lr_scheduler-CosineAnnealingWarmRestarts-step.md) | 是 | - |
