# torch.nn.functional.scaled_dot_product_attention

## 原生文档

- [torch.nn.functional.scaled_dot_product_attention](https://pytorch.org/docs/2.7/generated/torch.nn.functional.scaled_dot_product_attention.html)

## 是否支持

<term>Atlas A2 训练系列产品</term>/<term>Atlas A3 训练系列产品</term>：是

## 限制与说明

在当前版本中，sdpa（scaled_dot_product_attention）接口仅作为一项试用特性，此功能在后续版本中可能会有所调整或改进。请用户在使用过程中关注后续版本的迭代。
支持bf16、fp16和fp32。所有参数输入均符合以下约束<br>**约束**：<br>所有参数输入符合规格：<br>&#8226; 输入query、key、value的N：batch size，当前只支持[N，head_num, S(L), E(Ev)]的排布方式，取值范围1~2K<br>&#8226; 输入query的head num和key/value的head num必须成比例关系，即Nq/Nkv必须是非0整数，取值范围1~256<br>&#8226; 输入query的L：Target sequence length，取值范围1~512K<br>&#8226; 输入key、value的S：Source sequence length，取值范围1~512K<br>输入query、key、value的E：Embedding dimension of the query and key，取值范围1~512<br>&#8226; 输入value的Ev：Embedding dimension of the value，必须与E相等<br>&#8226; 输入attn_mask：当前支持[N, 1, L, S]、[N, head_num, L, S]、[1, 1, L, S]、[L, S]共4种排布方式<br>&#8226; 在使能is_causal计算时，attn_mask必须为None；不使能is_causal时，若attn_mask输入有效数据，输入数据类型必须是Bool类型<br>&#8226; 输入query、key、value的数据类型bf16、fp16、fp32<br>与原接口除了规格限制之外差异点：<br>&#8226; NPU的随机算法部分用DSA硬件实现，算法在DSA引擎固化与GPU算法实现存在差异，导致dropout功能和GPU结果不一致<br>&#8226; 当前接口支持输入query的head num和key/value的head num不等长，而原生PyTorch接口不支持
