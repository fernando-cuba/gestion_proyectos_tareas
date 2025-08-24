<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->is_admin) {
            return Project::with('tasks.user')->get();
        } else {
            return Project::whereHas('tasks', function($q) use ($user) {
                $q->where('user_id', $user->id);
            })->with(['tasks' => function($q) use ($user) {
                $q->where('user_id', $user->id);
            }, 'tasks.user'])->get();
        }
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'        => 'required|string|max:150',
            'description' => 'nullable|string',
        ]);

        $project = Project::create([
            'name'        => $data['name'],
            'description' => $data['description'] ?? '',
            'user_id'     => $request->user()->id,
        ]);

        return response()->json($project, 201);
    }

    public function show(Project $project)
    {
        return response()->json($project->load('tasks'));
    }

    public function update(Request $request, Project $project)
    {
        $data = $request->validate([
            'name'        => 'sometimes|string|max:150',
            'description' => 'nullable|string',
        ]);

        $project->update($data);

        return response()->json($project);
    }

    public function destroy(Project $project)
    {
        $project->delete();
        return response()->json(['message' => 'Proyecto eliminado']);
    }
}
