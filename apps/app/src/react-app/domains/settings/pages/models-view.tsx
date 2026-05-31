/** @jsxImportSource react */
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  LayoutSection,
  LayoutSectionDescription,
  LayoutSectionHeader,
  LayoutSectionItem,
  LayoutSectionItemDescription,
  LayoutSectionItemHeader,
  LayoutSectionItemTitle,
  LayoutSectionTitle,
  LayoutStack,
} from "../settings-layout";
import { SettingsNotice } from "../settings-section";

export function ModelsSettingsView() {
  const [promptEnhancement, setPromptEnhancement] = React.useState(() => {
    if (typeof window !== "undefined") {
      return window.localStorage.getItem("openwork.models.promptEnhancement") !== "false";
    }
    return true;
  });
  
  const handlePromptEnhancementChange = (val: boolean) => {
    setPromptEnhancement(val);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("openwork.models.promptEnhancement", val ? "true" : "false");
    }
  };

  const [autoTrain, setAutoTrain] = React.useState(false);
  const [updateStatus, setUpdateStatus] = React.useState<string | null>(null);
  const [isUpdating, setIsUpdating] = React.useState(false);

  const handleUpdateWeights = async () => {
    setIsUpdating(true);
    setUpdateStatus("Checking for new versions and weights...");
    
    // Mock the update process
    setTimeout(() => {
      setUpdateStatus("Successfully loaded latest weights and versions for active models.");
      setIsUpdating(false);
    }, 2000);
  };

  return (
    <LayoutStack>
      <LayoutSection>
        <LayoutSectionHeader>
          <LayoutSectionTitle>Model Settings</LayoutSectionTitle>
          <LayoutSectionDescription>
            Manage advanced capabilities for your models.
          </LayoutSectionDescription>
        </LayoutSectionHeader>

        <LayoutSectionItem className="flex-row items-center justify-between">
          <LayoutSectionItemHeader>
            <LayoutSectionItemTitle>Auto Prompt Enhancement</LayoutSectionItemTitle>
            <LayoutSectionItemDescription>
              Automatically expand small prompts into enhanced prompts with positive/negative examples and constraints to get the best results from the model.
            </LayoutSectionItemDescription>
          </LayoutSectionItemHeader>
          <Switch
            checked={promptEnhancement}
            onCheckedChange={handlePromptEnhancementChange}
          />
        </LayoutSectionItem>

        <LayoutSectionItem className="flex-row items-center justify-between">
          <LayoutSectionItemHeader>
            <LayoutSectionItemTitle>Auto-train from internet</LayoutSectionItemTitle>
            <LayoutSectionItemDescription>
              Allow the model to continuously gather new information from the internet to become smarter over time.
            </LayoutSectionItemDescription>
          </LayoutSectionItemHeader>
          <Switch
            checked={autoTrain}
            onCheckedChange={setAutoTrain}
          />
        </LayoutSectionItem>

        <LayoutSectionItem className="flex-row items-center justify-between">
          <LayoutSectionItemHeader>
            <LayoutSectionItemTitle>Update Models</LayoutSectionItemTitle>
            <LayoutSectionItemDescription>
              Load new versions and weights for the model so that it will get smarter over time.
            </LayoutSectionItemDescription>
          </LayoutSectionItemHeader>
          <Button onClick={handleUpdateWeights} disabled={isUpdating}>
            {isUpdating ? "Updating..." : "Load New Weights"}
          </Button>
        </LayoutSectionItem>

        {updateStatus && (
          <SettingsNotice tone={isUpdating ? "neutral" : "ready"}>
            {updateStatus}
          </SettingsNotice>
        )}
      </LayoutSection>
    </LayoutStack>
  );
}
