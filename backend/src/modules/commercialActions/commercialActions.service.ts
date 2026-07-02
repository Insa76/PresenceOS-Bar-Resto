import crypto from "crypto";

const actions: any[] = [];

export function getActions() {
  return actions;
}

export function createAction(
  data: any
) {
  const action = {
    id: crypto.randomUUID(),

    // INTERNA (Growth Center)
    title: data.title,
    reason: data.reason ?? data.message,

    // CLIENTE
    customerTitle:
      data.customerTitle ??
      data.title,

    customerMessage:
      data.customerMessage ??
      "Promoción especial disponible.",

    priority:
      data.priority ?? "LOW",

    active: false,

    createdAt: new Date(),
  };

  actions.push(action);

  return action;
}

export function activateAction(
  id: string
) {
  const action = actions.find(
    (a) => a.id === id
  );

  if (!action) {
    return null;
  }

  action.active = true;

  return action;
}

export function deactivateAction(
  id: string
) {
  const action = actions.find(
    (a) => a.id === id
  );

  if (!action) {
    return null;
  }

  action.active = false;

  return action;
}

export function getActiveActions() {
  return actions.filter(
    (a) => a.active
  );
}