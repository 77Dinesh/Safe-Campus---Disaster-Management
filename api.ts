import { io } from 'socket.io-client';

export const socket = io();

export async function fetchStats() {
  const res = await fetch('/api/stats');
  return res.json();
}

export async function fetchAlerts() {
  const res = await fetch('/api/alerts');
  return res.json();
}

export async function fetchDisasters() {
  const res = await fetch('/api/disasters');
  return res.json();
}

export async function fetchChatMessages() {
  const res = await fetch('/api/chat');
  return res.json();
}

export async function sendChatMessage(sender_id: number, sender_name: string, content: string) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender_id, sender_name, content }),
  });
  return res.json();
}
