# torch.cuda.Event

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 在使用支持的cuda接口时，需要将API名称中的cuda替换为NPU形式才能使用：torch.cuda.替换为torch_npu.npu.或torch.npu.。torch_npu.npu.和torch.npu.两种调用方式，功能一致。
>
> 原生文档：[torch.cuda.Event](https://pytorch.org/docs/2.10/generated/torch.cuda.Event.html)

**NPU接口**：torch_npu.npu.Event

**是否支持**：是

**限制与说明**：-

## elapsed_time

**NPU接口**：torch_npu.npu.Event.elapsed_time

**是否支持**：是

**限制与说明**：支持fp32

## from_ipc_handle

**NPU接口**：torch_npu.npu.Event.from_ipc_handle

**是否支持**：是

**限制与说明**：-

## ipc_handle

**NPU接口**：torch_npu.npu.Event.ipc_handle

**是否支持**：是

**限制与说明**：-

## query

**NPU接口**：torch_npu.npu.Event.query

**是否支持**：是

**限制与说明**：-

## wait

**NPU接口**：torch_npu.npu.Event.wait

**是否支持**：是

**限制与说明**：支持fp32
