import { useEffect, useState } from "react";
import { Edit2, Loader2, Plus, Bot, UserCircle, Zap, ShieldAlert, Link as LinkIcon, Settings2, Cpu } from "lucide-react";
import type { OpenworkServerClient } from "../../../../app/lib/openwork-server";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

type AgentItem = {
  name: string;
  namespace: string;
  description: string;
  path: string;
  isRouter: boolean;
  modelMode?: "auto" | "manual";
  modelId?: string | null;
};

export type AgentsViewProps = {
  workspaceName: string;
  workspaceId: string | null;
  openworkServerClient: OpenworkServerClient | null;
  busy: boolean;
  canWriteWorkspaceAgents: boolean;
  accessHint: string | null;
  extensions: any; // Using any for brevity here
  createSessionAndOpen: (command?: string) => Promise<string | undefined>;
};

const pageTitleClass = "text-[28px] font-semibold tracking-[-0.5px] text-dls-text";
const sectionTitleClass = "text-[15px] font-medium tracking-[-0.2px] text-dls-text";
const panelCardClass =
  "rounded-[20px] border border-dls-border bg-dls-surface p-5 transition-all hover:border-dls-border hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)]";

export function AgentsView(props: AgentsViewProps) {
  const [agents, setAgents] = useState<AgentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Model Settings Modal State
  const [editingAgent, setEditingAgent] = useState<AgentItem | null>(null);
  const [tempMode, setTempMode] = useState<"auto" | "manual">("auto");
  const [tempModel, setTempModel] = useState<string>("ollama/llama3");

  const MOCK_MODELS = [
    { id: "auto", name: "Auto Select (Best for Task)" },
    { id: "ollama/llama3", name: "Ollama: LLaMA 3" },
    { id: "ollama/mistral", name: "Ollama: Mistral" },
    { id: "claude-3-5-sonnet", name: "Anthropic: Claude 3.5 Sonnet" },
    { id: "gpt-4o", name: "OpenAI: GPT-4o" }
  ];

  const loadAgents = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!props.openworkServerClient) {
        throw new Error("OpenWork server client not available");
      }
      
      if (!props.workspaceId) {
        throw new Error("Workspace ID not available");
      }

      const response = await props.openworkServerClient.listAgents(props.workspaceId);
      setAgents(response.items.map((item: any) => ({
        ...item,
        modelMode: "auto",
        modelId: null
      })) || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load agents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAgents();
  }, [props.openworkServerClient, props.workspaceId]);

  const handleEditAgent = async (agent: AgentItem) => {
    await props.createSessionAndOpen(`@opencode open ${agent.path}`);
  };

  const handleCreateAgent = async () => {
    await props.createSessionAndOpen(`@agent-creator Create a new agent`);
  };

  const openModelSettings = (agent: AgentItem) => {
    setEditingAgent(agent);
    setTempMode(agent.modelMode || "auto");
    setTempModel(agent.modelId || "ollama/llama3");
  };

  const saveModelSettings = () => {
    if (!editingAgent) return;
    setAgents(prev => prev.map(a => 
      a.path === editingAgent.path 
        ? { ...a, modelMode: tempMode, modelId: tempMode === "manual" ? tempModel : null } 
        : a
    ));
    setEditingAgent(null);
  };

  return (
    <div className="flex flex-col gap-6 pt-4 pb-12 w-full max-w-4xl mx-auto px-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className={pageTitleClass}>Agents</h1>
          <p className="text-[14px] text-dls-text-tertiary max-w-[600px]">
            Manage custom AI agents in {props.workspaceName}. Create specialized agents for specific tasks and workflows.
          </p>
        </div>
        <Button onClick={handleCreateAgent} disabled={!props.canWriteWorkspaceAgents || props.busy}>
          <Plus size={16} className="mr-2" />
          Create Agent
        </Button>
      </div>

      {props.accessHint && (
        <div className="rounded-[12px] bg-dls-surface-elevated border border-dls-border p-4 text-[13px] text-dls-text-secondary">
          {props.accessHint}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="animate-spin text-dls-text-tertiary" />
        </div>
      ) : error ? (
        <div className="rounded-[12px] bg-red-500/10 border border-red-500/20 p-4 text-[13px] text-red-500">
          {error}
        </div>
      ) : agents.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-dls-border rounded-[20px]">
          <Bot className="mb-4 text-dls-text-tertiary" size={32} />
          <p className="text-[15px] font-medium text-dls-text">No agents found</p>
          <p className="text-[13px] text-dls-text-tertiary mt-1 mb-4">
            Create your first custom agent to get started.
          </p>
          <Button onClick={handleCreateAgent} variant="outline">
            Create Agent
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent) => (
            <div key={agent.path} className={panelCardClass + " flex flex-col group relative"}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-dls-surface-elevated flex items-center justify-center shrink-0 border border-dls-border">
                    {agent.isRouter ? <Bot size={16} /> : <UserCircle size={16} />}
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="font-semibold text-[14px] text-dls-text truncate">
                      {agent.name}
                    </span>
                    <span className="text-[12px] text-dls-text-tertiary truncate">
                      {agent.namespace}
                    </span>
                  </div>
                </div>
              </div>
              
              <p className="text-[13px] text-dls-text-secondary line-clamp-2 flex-grow mb-4">
                {agent.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-dls-border/50">
                <div className="flex gap-2">
                  <span className="flex items-center gap-1 text-[11px] font-medium px-2 py-1 bg-blue-500/10 text-blue-600 rounded-md truncate max-w-[120px]">
                    {agent.isRouter ? <Zap size={10} /> : <ShieldAlert size={10} />}
                    {agent.isRouter ? "Autonomous" : "Requires Review"}
                  </span>
                  {!agent.isRouter && (
                     <span className="flex items-center gap-1 text-[11px] font-medium px-2 py-1 bg-dls-surface-elevated text-dls-text-tertiary rounded-md">
                       <Cpu size={10} />
                       {agent.modelMode === "manual" ? agent.modelId?.split('/').pop() : "Auto Model"}
                     </span>
                  )}
                </div>
                
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 px-2 text-[12px]" 
                    onClick={() => openModelSettings(agent)}
                  >
                    <Settings2 size={12} className="mr-1.5" />
                    Configure
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 px-2 text-[12px]" 
                    onClick={() => handleEditAgent(agent)}
                  >
                    <Edit2 size={12} className="mr-1.5" />
                    Edit
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Model Settings Modal */}
      <Dialog open={!!editingAgent} onOpenChange={(open) => !open && setEditingAgent(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Agent Configuration</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-medium text-dls-text">Model Selection Mode</label>
              <div className="flex gap-2">
                <Button 
                  variant={tempMode === "auto" ? "default" : "outline"} 
                  className="flex-1"
                  onClick={() => setTempMode("auto")}
                >
                  <Zap size={14} className="mr-2" /> Auto
                </Button>
                <Button 
                  variant={tempMode === "manual" ? "default" : "outline"} 
                  className="flex-1"
                  onClick={() => setTempMode("manual")}
                >
                  <Cpu size={14} className="mr-2" /> Manual
                </Button>
              </div>
              <p className="text-[12px] text-dls-text-tertiary mt-1">
                {tempMode === "auto" 
                  ? "OpenWork will automatically select the best model based on the agent's current task." 
                  : "Force this agent to always use a specific model."}
              </p>
            </div>

            {tempMode === "manual" && (
              <div className="flex flex-col gap-2 mt-2">
                <label className="text-[13px] font-medium text-dls-text">Select Model</label>
                <select 
                  className="flex h-10 w-full items-center justify-between rounded-md border border-dls-border bg-dls-surface px-3 py-2 text-sm ring-offset-dls-surface placeholder:text-dls-text-tertiary focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={tempModel}
                  onChange={(e) => setTempModel(e.target.value)}
                >
                  {MOCK_MODELS.filter(m => m.id !== "auto").map(model => (
                    <option key={model.id} value={model.id}>{model.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <DialogFooter>
            <DialogClose>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={saveModelSettings}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
