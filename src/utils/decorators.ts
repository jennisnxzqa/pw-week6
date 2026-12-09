import test from "@playwright/test";

// @step: put it on a method and the method shows up as a named step in the HTML report.
// You do not need to know how it works inside. Use it, read the report.
export function step(stepName?: string) {
  return function decorator<This, Args extends unknown[], Return extends Promise<unknown>>(
    target: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
  ) {
    return function replacementMethod(this: This, ...args: Args): Return {
      let name = String(context.name);
      if (stepName) {
        name = stepName;
      }
      return test.step(name, async () => target.call(this, ...args)) as Return;
    };
  };
}
