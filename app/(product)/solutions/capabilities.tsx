import { Fragment } from "react";
import { ActionIcon } from "./action-icon";
import { TaskPrompt, WorkflowChoice, type PromptInfo } from "./prompt";
import { methods, type Flow } from "./stories/schema";
import styles from "./capabilities.module.css";

export function Capabilities({ name, flows, info }: {
  name: string;
  flows: readonly Flow[];
  info: (flow: Flow) => Omit<PromptInfo, "flow">;
}) {
  return (
    <fieldset className={styles.flows} aria-label={name + " workflows"} data-count={flows.length}>
      {flows.map((flow, index) => {
        const { id, label, steps, output, example, prompt } = flow;
        const task = { ...info(flow), flow: id };
        return (
          <Fragment key={id}>
            <WorkflowChoice event={task.event} flow={id} first={index === 0} />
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
              <div className={example ? styles.withExample : styles.output}>
                <span>What you get</span>
                <p>{output}</p>
                {example && <small><strong>Example</strong> · {example.summary}</small>}
                <TaskPrompt info={task} label={label} prompt={prompt} />
              </div>
              {example && <aside className={styles.detail} aria-label="Example details">{example.detail}</aside>}
            </div>
          </Fragment>
        );
      })}
    </fieldset>
  );
}
