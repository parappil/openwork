/** @jsxImportSource react */
import { useState } from "react";
import { Mail, MessageCircle, Share2, Globe, Plus, CheckCircle2, ChevronRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const pageTitleClass = "text-[28px] font-semibold tracking-[-0.5px] text-dls-text";
const panelCardClass =
  "rounded-[20px] border border-dls-border bg-dls-surface p-5 transition-all hover:border-dls-border hover:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)]";

type Connection = {
  id: string;
  name: string;
  category: "Email" | "Social" | "Workspace";
  icon: React.ReactNode;
  connected: boolean;
  description: string;
};

export function ConnectionsView() {
  const [connections, setConnections] = useState<Connection[]>([
    {
      id: "gmail",
      name: "Gmail",
      category: "Email",
      icon: <Mail className="text-red-500" />,
      connected: false,
      description: "Read, search, and send emails via Gmail.",
    },
    {
      id: "outlook",
      name: "Microsoft Outlook",
      category: "Email",
      icon: <Mail className="text-blue-500" />,
      connected: false,
      description: "Access your Outlook calendar and emails.",
    },
    {
      id: "instagram",
      name: "Instagram",
      category: "Social",
      icon: <Globe className="text-pink-500" />,
      connected: false,
      description: "Publish content and read comments on Instagram.",
    },
    {
      id: "facebook",
      name: "Facebook Pages",
      category: "Social",
      icon: <Share2 className="text-blue-600" />,
      connected: false,
      description: "Manage and post to your Facebook Pages.",
    },
    {
      id: "whatsapp",
      name: "WhatsApp Business",
      category: "Social",
      icon: <MessageCircle className="text-green-500" />,
      connected: false,
      description: "Send messages and reply to customers.",
    },
  ]);

  const [selectedConnection, setSelectedConnection] = useState<Connection | null>(null);
  const [apiKey, setApiKey] = useState("");

  const handleConnect = (id: string) => {
    const conn = connections.find(c => c.id === id);
    if (!conn) return;
    
    if (conn.connected) {
      // If already connected, maybe allow them to disconnect or reconfigure. For now, we'll just disconnect it.
      setConnections((prev) =>
        prev.map((c) => (c.id === id ? { ...c, connected: false } : c))
      );
    } else {
      // Open configuration dialog
      setSelectedConnection(conn);
      setApiKey("");
    }
  };

  const handleSaveConnection = () => {
    if (!selectedConnection) return;
    
    // In a real implementation, we would save the API key securely.
    setConnections((prev) =>
      prev.map((conn) => (conn.id === selectedConnection.id ? { ...conn, connected: true } : conn))
    );
    setSelectedConnection(null);
  };

  return (
    <div className="flex flex-col gap-6 pt-4 pb-12 w-full max-w-4xl mx-auto px-6">
      <div className="flex flex-col gap-1">
        <h1 className={pageTitleClass}>Connections & Integrations</h1>
        <p className="text-[14px] text-dls-text-tertiary max-w-[600px]">
          Connect external services to allow your agents to read data, send messages, and post content. 
          Agents can be configured to act autonomously or wait for your review.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {connections.map((conn) => (
          <div key={conn.id} className={`${panelCardClass} flex flex-col group relative`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-[10px] bg-dls-surface-elevated flex items-center justify-center shrink-0 border border-dls-border shadow-sm">
                  {conn.icon}
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="font-semibold text-[14px] text-dls-text truncate">
                    {conn.name}
                  </span>
                  <span className="text-[12px] text-dls-text-tertiary truncate">
                    {conn.category}
                  </span>
                </div>
              </div>
            </div>
            
            <p className="text-[13px] text-dls-text-secondary line-clamp-2 flex-grow mb-4">
              {conn.description}
            </p>
            
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-dls-border/50">
              {conn.connected ? (
                <div className="flex items-center gap-1.5 text-[13px] font-medium text-green-600">
                  <CheckCircle2 size={14} />
                  Connected
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-[13px] font-medium text-dls-text-tertiary">
                  <Lock size={14} />
                  Requires Auth
                </div>
              )}
              
              <Button 
                variant={conn.connected ? "outline" : "default"}
                size="sm" 
                className="h-8 px-3 text-[13px]" 
                onClick={() => handleConnect(conn.id)}
              >
                {conn.connected ? "Configure" : "Connect"}
              </Button>
            </div>
          </div>
        ))}
        
        {/* Placeholder for Adding Custom Webhook/API */}
        <div className={`${panelCardClass} flex flex-col border-dashed items-center justify-center text-center cursor-pointer hover:bg-dls-surface-hover transition-colors`}>
           <div className="h-10 w-10 rounded-full bg-dls-surface-elevated flex items-center justify-center shrink-0 border border-dls-border mb-3 text-dls-text-tertiary">
             <Plus size={20} />
           </div>
           <span className="font-medium text-[14px] text-dls-text">Custom Webhook</span>
           <span className="text-[12px] text-dls-text-tertiary mt-1">Connect any REST API</span>
        </div>
      </div>

      <Dialog open={!!selectedConnection} onOpenChange={(open) => !open && setSelectedConnection(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Connect {selectedConnection?.name}</DialogTitle>
            <DialogDescription>
              Enter your API key or access token to connect {selectedConnection?.name} to OpenWork.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="apiKey" className="text-sm font-medium">
                API Key / Access Token
              </Label>
              <Input
                id="apiKey"
                type="password"
                placeholder="Enter your token here..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>
            {selectedConnection?.category === "Social" && (
              <p className="text-xs text-dls-text-tertiary">
                This token will be securely stored and used by your agents to draft and publish social media posts automatically.
              </p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedConnection(null)}>
              Cancel
            </Button>
            <Button onClick={handleSaveConnection} disabled={!apiKey.trim()}>
              Save Connection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
