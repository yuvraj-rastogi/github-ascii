import { createApp } from './App.js';

const root = document.getElementById('app');
if (root) {
  root.appendChild(createApp());
}
