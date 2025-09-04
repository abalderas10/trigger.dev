import { logger, task } from "@trigger.dev/sdk/v3";

export const helloWorldTask = task({
  id: "hello-world",
  run: async (payload: { name: string }) => {
    logger.log("Hello, world!", { payload });

    return {
      message: `Hello, ${payload.name}!`,
      timestamp: new Date().toISOString(),
    };
  },
});

export const scheduledTask = task({
  id: "scheduled-task",
  run: async () => {
    logger.log("This is a scheduled task running!");
    
    // Simulate some work
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      status: "completed",
      executedAt: new Date().toISOString(),
    };
  },
});