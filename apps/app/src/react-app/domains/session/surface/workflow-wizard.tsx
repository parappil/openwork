import { useState } from "react";
import { X, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RecipeItem } from "../../settings/pages/recipe-data";
import type { ModelRef } from "../../../../app/types";

export type WorkflowWizardProps = {
  recipe: RecipeItem;
  onClose: () => void;
  onRun: (prompt: string, selectedModelName?: string) => void;
  availableModels?: ModelRef[];
};

export function WorkflowWizard({ recipe, onClose, onRun, availableModels }: WorkflowWizardProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRun = () => {
    // Fill in default values for missing select fields
    const finalData = { ...formData };
    recipe.fields.forEach(f => {
      if (!finalData[f.name]) {
        if (f.type === "select" && f.options && f.options.length > 0) {
          finalData[f.name] = f.options[0];
        } else {
          finalData[f.name] = f.placeholder || "";
        }
      }
    });
    
    const prompt = recipe.promptTemplate(finalData);
    
    // Check if there is an isModelSelector field and extract its value
    let selectedModelName: string | undefined = undefined;
    const modelField = recipe.fields.find(f => f.isModelSelector);
    if (modelField && finalData[modelField.name]) {
      const val = finalData[modelField.name];
      // Only set selectedModelName if it's not Auto
      if (!val.toLowerCase().includes("auto")) {
        selectedModelName = val;
      }
    }
    
    onRun(prompt, selectedModelName);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg overflow-hidden rounded-[24px] bg-dls-surface shadow-2xl ring-1 ring-dls-border">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-dls-border px-6 py-5">
          <div className="flex items-center gap-3">
            {recipe.icon ? (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dls-hover">
                <img src={recipe.icon} alt="" className="h-5 w-5" />
              </div>
            ) : null}
            <div>
              <h2 className="text-lg font-semibold text-dls-text">{recipe.name}</h2>
              <p className="text-sm text-dls-secondary line-clamp-1">{recipe.description}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-dls-secondary hover:bg-dls-hover hover:text-dls-text transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="mb-6 text-sm text-dls-secondary">
            Configure the specific details for your workflow before launching the agent swarm.
          </p>

          <div className="flex flex-col gap-5">
            {recipe.fields.map(field => (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label className="text-[13px] font-medium text-dls-text">
                  {field.label}
                </label>
                
                {field.type === "text" && (
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    value={formData[field.name] || ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="w-full rounded-xl border border-dls-border bg-dls-hover px-4 py-2.5 text-sm text-dls-text placeholder-dls-secondary/60 focus:border-dls-accent focus:outline-none focus:ring-1 focus:ring-dls-accent transition-all"
                  />
                )}

                {field.type === "textarea" && (
                  <textarea
                    placeholder={field.placeholder}
                    value={formData[field.name] || ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    rows={3}
                    className="w-full resize-none rounded-xl border border-dls-border bg-dls-hover px-4 py-2.5 text-sm text-dls-text placeholder-dls-secondary/60 focus:border-dls-accent focus:outline-none focus:ring-1 focus:ring-dls-accent transition-all"
                  />
                )}

                {field.type === "select" && (
                  <select
                    value={formData[field.name] || (field.isModelSelector ? "Auto (Best Available)" : field.options?.[0] || "")}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="w-full appearance-none rounded-xl border border-dls-border bg-dls-hover px-4 py-2.5 text-sm text-dls-text focus:border-dls-accent focus:outline-none focus:ring-1 focus:ring-dls-accent transition-all"
                  >
                    {field.isModelSelector && availableModels ? (
                      <>
                        <option value="Auto (Best Available)">Auto (Best Available)</option>
                        {availableModels.map(m => (
                          <option key={`${m.providerID}/${m.modelID}`} value={m.name || m.modelID}>
                            {m.name || m.modelID}
                          </option>
                        ))}
                      </>
                    ) : field.options?.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-dls-border bg-dls-hover/30 px-6 py-4">
          <Button variant="outline" onClick={onClose} className="rounded-xl px-5">
            Cancel
          </Button>
          <Button onClick={handleRun} className="flex items-center gap-2 rounded-xl px-5 bg-dls-accent text-white hover:bg-dls-accent/90 shadow-sm">
            <Play size={16} className="fill-current" />
            Launch Workflow
          </Button>
        </div>
      </div>
    </div>
  );
}
