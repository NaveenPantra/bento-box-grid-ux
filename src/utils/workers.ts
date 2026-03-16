"use client";

export class QueryableWorker<
  EventType extends string,
  EventData extends { type: EventType; payload: unknown },
> {
  worker: Worker;
  listeners: { [key in string]: ((data: MessageEvent<EventData>) => void)[] };

  constructor(worker: Worker) {
    this.worker = worker;
    this.listeners = {};
    this.init();
  }

  init = () => {
    this.worker.onerror = this.onError;
    this.worker.onmessage = this.onMessage;
  };

  onError = (event: ErrorEvent) => {
    console.error(event);
  };

  dispatchListeners = (eventType: EventType, data: MessageEvent<EventData>) => {
    if (!this.listeners[eventType]) return;
    this.listeners[eventType].forEach((listener) => listener(data));
  };

  onMessage = (event: MessageEvent<EventData>) => {
    const { type } = event.data;
    if (!type) return;
    this.dispatchListeners(type, event);
  };

  postMessage = (message: unknown) => {
    this.worker.postMessage(message);
  };

  addEventListener = (
    eventType: EventType,
    listener: (data: MessageEvent<EventData>) => void,
  ) => {
    if (!this.listeners[eventType]) {
      this.listeners[eventType] = [];
    }
    this.listeners[eventType].push(listener);
  };

  removeEventListener = (
    eventType: EventType,
    listener: (data: MessageEvent<EventData>) => void,
  ) => {
    if (!this.listeners[eventType]) return;
    this.listeners[eventType] = this.listeners[eventType].filter(
      (l) => l !== listener,
    );
  };

  terminate = () => {
    this.worker.terminate();
  };
}
