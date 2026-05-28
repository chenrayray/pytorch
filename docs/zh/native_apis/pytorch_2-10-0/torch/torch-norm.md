# torch.norm

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.norm](https://pytorch.org/docs/2.10/generated/torch.norm.html)

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64<br>参数p为负数时，计算结果可能存在精度误差<br>参数dim指定为输入tensor中shape维度值为1的轴时，计算结果可能存在精度误差
