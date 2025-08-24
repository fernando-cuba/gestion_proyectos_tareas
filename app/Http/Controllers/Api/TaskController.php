<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        $query = Task::with('project', 'user');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('project_id')) {
            $query->where('project_id', $request->project_id);
        }

        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title'       => 'required|string|max:150',
            'description' => 'nullable|string',
            'project_id'  => 'required|exists:projects,id',
            'user_id'     => 'nullable|exists:users,id',
            'status'      => 'required|in:pending,in_progress,completed',
        ]);

        $task = Task::create($data);

        // Actualizar progreso del proyecto
        $task->project->updateProgress();

        return response()->json($task, 201);
    }

    public function show(Task $task)
    {
        return response()->json($task->load('project', 'user'));
    }

    public function update(Request $request, Task $task)
    {
        $data = $request->validate([
            'title'       => 'sometimes|string|max:150',
            'description' => 'nullable|string',
            'user_id'     => 'nullable|exists:users,id',
            'status'      => 'sometimes|in:pending,in_progress,completed',
        ]);

        $task->update($data);

        // Actualizar progreso del proyecto
        $task->project->updateProgress();

        return response()->json($task);
    }

    public function destroy(Task $task)
    {
        $task->delete();
        return response()->json(['message' => 'Tarea eliminada']);
    }

    public function byProject($projectId)
    {
        return response()->json(Task::where('project_id', $projectId)->get());
    }

    public function byUser($userId)
    {
        return response()->json(Task::where('user_id', $userId)->get());
    }
}
