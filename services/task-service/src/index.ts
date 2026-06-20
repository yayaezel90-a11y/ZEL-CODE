export class TaskService {
  readonly description = 'Tasks, subtasks, dependencies, assignments, comments, Kanban, list, timeline, and calendar views.';

  async createTask() {
    return { service: 'task-service', action: 'createTask', status: 'planned' };
  }

  async assignTask() {
    return { service: 'task-service', action: 'assignTask', status: 'planned' };
  }

  async completeTask() {
    return { service: 'task-service', action: 'completeTask', status: 'planned' };
  }

  async linkDependency() {
    return { service: 'task-service', action: 'linkDependency', status: 'planned' };
  }

  async createSubtask() {
    return { service: 'task-service', action: 'createSubtask', status: 'planned' };
  }

}
