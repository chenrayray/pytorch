# torch.distributed.elastic

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Multiprocessing

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.elastic.multiprocessing.api.LogsSpecs](torch-distributed-elastic-multiprocessing-api-LogsSpecs.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.LogsSpecs.reify](torch-distributed-elastic-multiprocessing-api-LogsSpecs-reify.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.errors.record](torch-distributed-elastic-multiprocessing-errors-record.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.errors.ChildFailedError](torch-distributed-elastic-multiprocessing-errors-ChildFailedError.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.errors.ErrorHandler](torch-distributed-elastic-multiprocessing-errors-ErrorHandler.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.errors.ProcessFailure](torch-distributed-elastic-multiprocessing-errors-ProcessFailure.md) | 是 | - |

## Rendezvous

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.elastic.rendezvous.RendezvousParameters](torch-distributed-elastic-rendezvous-RendezvousParameters.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousParameters.get](torch-distributed-elastic-rendezvous-RendezvousParameters-get.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousParameters.get_as_bool](torch-distributed-elastic-rendezvous-RendezvousParameters-get_as_bool.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousParameters.get_as_int](torch-distributed-elastic-rendezvous-RendezvousParameters-get_as_int.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandlerRegistry](torch-distributed-elastic-rendezvous-RendezvousHandlerRegistry.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler](torch-distributed-elastic-rendezvous-RendezvousHandler.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.get_backend](torch-distributed-elastic-rendezvous-RendezvousHandler-get_backend.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.get_run_id](torch-distributed-elastic-rendezvous-RendezvousHandler-get_run_id.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.is_closed](torch-distributed-elastic-rendezvous-RendezvousHandler-is_closed.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.next_rendezvous](torch-distributed-elastic-rendezvous-RendezvousHandler-next_rendezvous.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.num_nodes_waiting](torch-distributed-elastic-rendezvous-RendezvousHandler-num_nodes_waiting.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.set_closed](torch-distributed-elastic-rendezvous-RendezvousHandler-set_closed.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.shutdown](torch-distributed-elastic-rendezvous-RendezvousHandler-shutdown.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousHandler.use_agent_store](torch-distributed-elastic-rendezvous-RendezvousHandler-use_agent_store.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.RendezvousInfo](torch-distributed-elastic-rendezvous-RendezvousInfo.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousError](torch-distributed-elastic-rendezvous-api-RendezvousError.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousClosedError](torch-distributed-elastic-rendezvous-api-RendezvousClosedError.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousTimeoutError](torch-distributed-elastic-rendezvous-api-RendezvousTimeoutError.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousConnectionError](torch-distributed-elastic-rendezvous-api-RendezvousConnectionError.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousStateError](torch-distributed-elastic-rendezvous-api-RendezvousStateError.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousGracefulExitError](torch-distributed-elastic-rendezvous-api-RendezvousGracefulExitError.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousStoreInfo](torch-distributed-elastic-rendezvous-api-RendezvousStoreInfo.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.api.RendezvousStoreInfo.build](torch-distributed-elastic-rendezvous-api-RendezvousStoreInfo-build.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.create_handler](torch-distributed-elastic-rendezvous-dynamic_rendezvous-create_handler.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.DynamicRendezvousHandler](torch-distributed-elastic-rendezvous-dynamic_rendezvous-DynamicRendezvousHandler.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.DynamicRendezvousHandler.from_backend](torch-distributed-elastic-rendezvous-dynamic_rendezvous-DynamicRendezvousHandler-from_backend.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousBackend](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousBackend.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousBackend.get_state](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousBackend-get_state.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousBackend.name](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousBackend-name.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousBackend.set_state](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousBackend-set_state.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousTimeout](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousTimeout.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousTimeout.close](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousTimeout-close.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousTimeout.heartbeat](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousTimeout-heartbeat.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousTimeout.join](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousTimeout-join.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.dynamic_rendezvous.RendezvousTimeout.last_call](torch-distributed-elastic-rendezvous-dynamic_rendezvous-RendezvousTimeout-last_call.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.c10d_rendezvous_backend.create_backend](torch-distributed-elastic-rendezvous-c10d_rendezvous_backend-create_backend.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.c10d_rendezvous_backend.C10dRendezvousBackend](torch-distributed-elastic-rendezvous-c10d_rendezvous_backend-C10dRendezvousBackend.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.c10d_rendezvous_backend.C10dRendezvousBackend.get_state](torch-distributed-elastic-rendezvous-c10d_rendezvous_backend-C10dRendezvousBackend-get_state.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.c10d_rendezvous_backend.C10dRendezvousBackend.name](torch-distributed-elastic-rendezvous-c10d_rendezvous_backend-C10dRendezvousBackend-name.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.c10d_rendezvous_backend.C10dRendezvousBackend.set_state](torch-distributed-elastic-rendezvous-c10d_rendezvous_backend-C10dRendezvousBackend-set_state.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_rendezvous_backend.create_backend](torch-distributed-elastic-rendezvous-etcd_rendezvous_backend-create_backend.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_rendezvous_backend.EtcdRendezvousBackend](torch-distributed-elastic-rendezvous-etcd_rendezvous_backend-EtcdRendezvousBackend.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_rendezvous_backend.EtcdRendezvousBackend.get_state](torch-distributed-elastic-rendezvous-etcd_rendezvous_backend-EtcdRendezvousBackend-get_state.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_rendezvous_backend.EtcdRendezvousBackend.name](torch-distributed-elastic-rendezvous-etcd_rendezvous_backend-EtcdRendezvousBackend-name.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_rendezvous_backend.EtcdRendezvousBackend.set_state](torch-distributed-elastic-rendezvous-etcd_rendezvous_backend-EtcdRendezvousBackend-set_state.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_rendezvous.EtcdRendezvousHandler](torch-distributed-elastic-rendezvous-etcd_rendezvous-EtcdRendezvousHandler.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_store.EtcdStore](torch-distributed-elastic-rendezvous-etcd_store-EtcdStore.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_store.EtcdStore.add](torch-distributed-elastic-rendezvous-etcd_store-EtcdStore-add.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_store.EtcdStore.check](torch-distributed-elastic-rendezvous-etcd_store-EtcdStore-check.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_store.EtcdStore.get](torch-distributed-elastic-rendezvous-etcd_store-EtcdStore-get.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_store.EtcdStore.set](torch-distributed-elastic-rendezvous-etcd_store-EtcdStore-set.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_store.EtcdStore.wait](torch-distributed-elastic-rendezvous-etcd_store-EtcdStore-wait.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_store.EtcdStore.set_timeout](torch-distributed-elastic-rendezvous-etcd_store-EtcdStore-set_timeout.md) | 是 | - |
| [torch.distributed.elastic.rendezvous.etcd_server.EtcdServer](torch-distributed-elastic-rendezvous-etcd_server-EtcdServer.md) | 否 | - |

## Timer

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.elastic.timer.configure](torch-distributed-elastic-timer-configure.md) | 是 | - |
| [torch.distributed.elastic.timer.debug_info_logging.log_debug_info_for_expired_timers](torch-distributed-elastic-timer-debug_info_logging-log_debug_info_for_expired_timers.md) | 是 | - |
| [torch.distributed.elastic.timer.expires](torch-distributed-elastic-timer-expires.md) | 是 | - |
| [torch.distributed.elastic.timer.LocalTimerServer](torch-distributed-elastic-timer-LocalTimerServer.md) | 是 | - |
| [torch.distributed.elastic.timer.LocalTimerClient](torch-distributed-elastic-timer-LocalTimerClient.md) | 是 | - |
| [torch.distributed.elastic.timer.FileTimerServer](torch-distributed-elastic-timer-FileTimerServer.md) | 是 | - |
| [torch.distributed.elastic.timer.FileTimerClient](torch-distributed-elastic-timer-FileTimerClient.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerRequest](torch-distributed-elastic-timer-TimerRequest.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerServer](torch-distributed-elastic-timer-TimerServer.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerServer.clear_timers](torch-distributed-elastic-timer-TimerServer-clear_timers.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerServer.get_expired_timers](torch-distributed-elastic-timer-TimerServer-get_expired_timers.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerServer.register_timers](torch-distributed-elastic-timer-TimerServer-register_timers.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerClient](torch-distributed-elastic-timer-TimerClient.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerClient.acquire](torch-distributed-elastic-timer-TimerClient-acquire.md) | 是 | - |
| [torch.distributed.elastic.timer.TimerClient.release](torch-distributed-elastic-timer-TimerClient-release.md) | 是 | - |

## Metrics

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.elastic.metrics.api.MetricHandler](torch-distributed-elastic-metrics-api-MetricHandler.md) | 是 | - |
| [torch.distributed.elastic.metrics.api.ConsoleMetricHandler](torch-distributed-elastic-metrics-api-ConsoleMetricHandler.md) | 是 | - |
| [torch.distributed.elastic.metrics.api.NullMetricHandler](torch-distributed-elastic-metrics-api-NullMetricHandler.md) | 是 | - |
| [torch.distributed.elastic.metrics.configure](torch-distributed-elastic-metrics-configure.md) | 是 | - |
| [torch.distributed.elastic.metrics.prof](torch-distributed-elastic-metrics-prof.md) | 是 | - |
| [torch.distributed.elastic.metrics.put_metric](torch-distributed-elastic-metrics-put_metric.md) | 是 | - |

## Events

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.elastic.events.record](torch-distributed-elastic-events-record.md) | 是 | - |
| [torch.distributed.elastic.events.get_logging_handler](torch-distributed-elastic-events-get_logging_handler.md) | 是 | - |
| [torch.distributed.elastic.events.api.Event](torch-distributed-elastic-events-api-Event.md) | 是 | - |
| [torch.distributed.elastic.events.api.EventSource](torch-distributed-elastic-events-api-EventSource.md) | 是 | - |
| [torch.distributed.elastic.events.api.EventMetadataValue](torch-distributed-elastic-events-api-EventMetadataValue.md) | 是 | - |
| [torch.distributed.elastic.events.construct_and_record_rdzv_event](torch-distributed-elastic-events-construct_and_record_rdzv_event.md) | 是 | - |

## 其他

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.elastic.agent.server.ElasticAgent](torch-distributed-elastic-agent-server-ElasticAgent.md) | 是 | - |
| [torch.distributed.elastic.agent.server.ElasticAgent.get_worker_group](torch-distributed-elastic-agent-server-ElasticAgent-get_worker_group.md) | 是 | - |
| [torch.distributed.elastic.agent.server.ElasticAgent.run](torch-distributed-elastic-agent-server-ElasticAgent-run.md) | 是 | - |
| [torch.distributed.elastic.agent.server.WorkerSpec](torch-distributed-elastic-agent-server-WorkerSpec.md) | 是 | - |
| [torch.distributed.elastic.agent.server.WorkerSpec.get_entrypoint_name](torch-distributed-elastic-agent-server-WorkerSpec-get_entrypoint_name.md) | 是 | - |
| [torch.distributed.elastic.agent.server.WorkerState](torch-distributed-elastic-agent-server-WorkerState.md) | 是 | - |
| [torch.distributed.elastic.agent.server.WorkerState.is_running](torch-distributed-elastic-agent-server-WorkerState-is_running.md) | 是 | - |
| [torch.distributed.elastic.control_plane.worker_main](torch-distributed-elastic-control_plane-worker_main.md) | 是 | - |
| [torch.distributed.elastic.agent.server.Worker](torch-distributed-elastic-agent-server-Worker.md) | 是 | - |
| [torch.distributed.elastic.agent.server.WorkerGroup](torch-distributed-elastic-agent-server-WorkerGroup.md) | 是 | - |
| [torch.distributed.elastic.agent.server.local_elastic_agent.LocalElasticAgent](torch-distributed-elastic-agent-server-local_elastic_agent-LocalElasticAgent.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent](torch-distributed-elastic-agent-server-SimpleElasticAgent.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._assign_worker_ranks](torch-distributed-elastic-agent-server-SimpleElasticAgent-_assign_worker_ranks.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._exit_barrier](torch-distributed-elastic-agent-server-SimpleElasticAgent-_exit_barrier.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._initialize_workers](torch-distributed-elastic-agent-server-SimpleElasticAgent-_initialize_workers.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._monitor_workers](torch-distributed-elastic-agent-server-SimpleElasticAgent-_monitor_workers.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._rendezvous](torch-distributed-elastic-agent-server-SimpleElasticAgent-_rendezvous.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._restart_workers](torch-distributed-elastic-agent-server-SimpleElasticAgent-_restart_workers.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._shutdown](torch-distributed-elastic-agent-server-SimpleElasticAgent-_shutdown.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._start_workers](torch-distributed-elastic-agent-server-SimpleElasticAgent-_start_workers.md) | 是 | - |
| [torch.distributed.elastic.agent.server.SimpleElasticAgent._stop_workers](torch-distributed-elastic-agent-server-SimpleElasticAgent-_stop_workers.md) | 是 | - |
| [torch.distributed.elastic.agent.server.api.RunResult](torch-distributed-elastic-agent-server-api-RunResult.md) | 是 | - |
| [torch.distributed.elastic.agent.server.health_check_server.create_healthcheck_server](torch-distributed-elastic-agent-server-health_check_server-create_healthcheck_server.md) | 是 | - |
| [torch.distributed.elastic.agent.server.health_check_server.HealthCheckServer](torch-distributed-elastic-agent-server-health_check_server-HealthCheckServer.md) | 是 | - |
| [torch.distributed.elastic.agent.server.health_check_server.HealthCheckServer.start](torch-distributed-elastic-agent-server-health_check_server-HealthCheckServer-start.md) | 是 | - |
| [torch.distributed.elastic.agent.server.health_check_server.HealthCheckServer.stop](torch-distributed-elastic-agent-server-health_check_server-HealthCheckServer-stop.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.start_processes](torch-distributed-elastic-multiprocessing-start_processes.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.PContext](torch-distributed-elastic-multiprocessing-api-PContext.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.MultiprocessContext](torch-distributed-elastic-multiprocessing-api-MultiprocessContext.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.SubprocessContext](torch-distributed-elastic-multiprocessing-api-SubprocessContext.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.RunProcsResult](torch-distributed-elastic-multiprocessing-api-RunProcsResult.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.DefaultLogsSpecs](torch-distributed-elastic-multiprocessing-api-DefaultLogsSpecs.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.DefaultLogsSpecs.reify](torch-distributed-elastic-multiprocessing-api-DefaultLogsSpecs-reify.md) | 是 | - |
| [torch.distributed.elastic.multiprocessing.api.LogsDest](torch-distributed-elastic-multiprocessing-api-LogsDest.md) | 是 | - |
