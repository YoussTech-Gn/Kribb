import { Href } from "expo-router";
import { router } from "expo-router";

export const navigateAfterAuth = ({ decorateUrl, session }: any) => {
  if (session?.currentTask) return;
  router.push(decorateUrl("/") as Href);
};
