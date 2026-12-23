import { Fragment } from "react";
import { ActionIcon } from "./action-icon";
import { TaskPrompt, type PromptInfo } from "./prompt";
import { methods, type Flow } from "./stories/schema";
import styles from "./capabilities.module.css";

export function Capabilities({ name, flows, info }: {
  name: string;
  flows: readonly Flow[];
  info: (flow: Flow) => PromptInfo;
}) {
  return (
    <fieldset className={styles.flows} aria-label={name + " workflows"} data-count={flows.length}>
      {flows.map((flow, index) => {
        const { id, label, steps, output, prompt } = flow;
        return (
          <Fragment key={id}>
            <input type="radio" name="workflow" id={"flow-" + id} defaultChecked={index === 0} aria-controls={"steps-" + id} />
            <label htmlFor={"flow-" + id}>{label}</label>
            <div className={styles.panel} id={"steps-" + id}>
              <ol>
                {steps.map(({ title, text, method, icon }) => (
                  <li key={title}>
                    <ActionIcon name={icon} />
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span className={styles.method} data-method={method}>
                      <img width="16" height="16" alt="" src="/favicon.svg" />
                      {methods[method].label}
                    </span>
                  </li>
                ))}
              </ol>
              <div className={styles.output}>
                <span>What you get</span>
                <p>{output}</p>
                <TaskPrompt info={info(flow)} label={label} prompt={prompt} />
              </div>
            </div>
          </Fragment>
        );
      })}
    </fieldset>
  );
}
