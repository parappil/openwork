import { useState } from "react";
import { Plus, Workflow, Network, Zap, Clock, Play, Trash2, Edit2, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

export type RecipesViewProps = {
  workspaceName: string;
  workspaceId: string | null;
  busy: boolean;
};

import { RECIPES, type RecipeItem } from "./recipe-data";

const pageTitleClass = "text-[28px] font-semibold tracking-[-0.5px] text-dls-text";
const panelCardClass =
  "rounded-[20px] border border-dls-border bg-dls-surface p-5 transition-all hover:border-dls-border hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)]";

export function RecipesView(props: RecipesViewProps) {
  const [recipes, setRecipes] = useState<RecipeItem[]>(RECIPES);

  const [creating, setCreating] = useState(false);

  const handleDelete = (id: string) => {
    setRecipes(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="flex flex-col gap-6 pt-4 pb-12 w-full max-w-4xl mx-auto px-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className={pageTitleClass}>Recipes</h1>
          <p className="text-[14px] text-dls-text-tertiary max-w-[600px]">
            Build multi-agent workflows and connect them to real-world tasks in {props.workspaceName}.
          </p>
        </div>
        <Button onClick={() => setCreating(true)} disabled={props.busy || creating}>
          <Plus className="mr-2 size-4" />
          Create Recipe
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recipes.length === 0 ? (
          <div className="col-span-1 md:col-span-2 flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-dls-border rounded-[20px]">
            <Workflow className="size-10 text-dls-icon-tertiary mb-3" />
            <h3 className="text-[15px] font-medium text-dls-text">No Recipes Yet</h3>
            <p className="text-[13px] text-dls-text-tertiary mt-1">
              Create your first workflow to automate tasks with your agents.
            </p>
          </div>
        ) : (
          recipes.map((recipe) => (
            <div key={recipe.id} className={`${panelCardClass} flex flex-col justify-between group`}>
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="bg-dls-icon-bg p-2 rounded-lg">
                      <Workflow className="size-5 text-dls-icon" />
                    </div>
                    <h3 className="font-semibold text-dls-text">{recipe.name}</h3>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit2 className="size-4 text-dls-icon-tertiary" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-red-500" onClick={() => handleDelete(recipe.id)}>
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-dls-text-tertiary mt-2 h-10 line-clamp-2">
                  {recipe.description}
                </p>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-dls-border">
                  <Network className="size-3.5 text-dls-icon-tertiary" />
                  <span className="text-xs text-dls-text-tertiary">
                    {recipe.agents.join(", ")}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-dls-surface-elevated rounded-md">
                  {recipe.status === "running" ? (
                    <Zap className="size-3 text-yellow-500" />
                  ) : recipe.status === "scheduled" ? (
                    <Clock className="size-3 text-blue-500" />
                  ) : (
                    <Bot className="size-3 text-dls-icon-tertiary" />
                  )}
                  <span className="text-[11px] font-medium capitalize text-dls-text-secondary">
                    {recipe.status}
                  </span>
                </div>
                <Button size="sm" variant="secondary" className="h-7 text-xs px-3">
                  <Play className="mr-1 size-3" />
                  Run Now
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
