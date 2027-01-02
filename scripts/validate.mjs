#!/usr/bin/env node
// Checks content files and local asset paths. Run: node scripts/validate.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const errors = [];
const warnings = [];
const check = (condition, message) => { if (!condition) errors.push(message); };

const data = {};
for (const file of readdirSync(join(root, 'data')).filter((name) => name.endsWith('.json'))) {
  try {
    data[file.replace('.json', '')] = JSON.parse(readFileSync(join(root, 'data', file), 'utf8'));
  } catch (error) {
    errors.push(`data/${file}: ${error.message}`);
  }
}

const sprite = readFileSync(join(root, 'assets/icons/sprite.svg'), 'utf8');
const checkIcon = (id, where) => { if (id) check(sprite.includes(`id="${id}"`), `${where}: icon "${id}" is not in the sprite`); };
const checkPath = (path, where) => { if (path) check(existsSync(join(root, path)), `${where}: missing file ${path}`); };
const checkUrl = (url, where) => { if (url) check(/^(https:\/\/|mailto:)/.test(url), `${where}: URL must use https or mailto: ${url}`); };
const checkDate = (value, where) => { if (value) check(/^\d{4}(-\d{2}(-\d{2})?)?$/.test(value), `${where}: use YYYY, YYYY-MM or YYYY-MM-DD, not "${value}"`); };

function checkList(list, name, required) {
  const seen = new Set();
  check(Array.isArray(list), `${name}: expected a list`);
  for (const [index, item] of (list ?? []).entries()) {
    const where = `${name}[${item.id ?? index}]`;
    check(item.id && !seen.has(item.id), `${where}: id is missing or duplicated`);
    seen.add(item.id);
    for (const key of required) check(item[key] !== undefined && item[key] !== '', `${where}: "${key}" is required`);
  }
  return list ?? [];
}

if (errors.length === 0) {
  const { profile } = data;
  for (const key of ['name', 'role', 'headline', 'intro', 'email']) check(profile[key], `profile: "${key}" is required`);
  checkPath(profile.avatar?.src, 'profile.avatar');
  for (const item of checkList(profile.social, 'social', ['label', 'url', 'icon'])) {
    checkIcon(item.icon, `social[${item.id}]`);
    checkUrl(item.url, `social[${item.id}]`);
  }
  for (const item of profile.beyond ? checkList(profile.beyond.links, 'beyond', ['label', 'url']) : []) {
    checkUrl(item.url, `beyond[${item.id}]`);
  }
  if (profile.resume?.enabled) {
    for (const entry of [profile.resume, profile.resume.pdf]) {
      if (entry?.file && !existsSync(join(root, entry.file))) warnings.push(`resume: ${entry.file} not found, so its button stays hidden`);
    }
  }

  const roles = checkList(data.experience.experience, 'experience', ['company', 'position', 'type', 'summary']);
  for (const role of roles) {
    checkPath(role.logo, `experience[${role.id}]`);
    checkDate(role.start, `experience[${role.id}]`);
    checkDate(role.end, `experience[${role.id}]`);
  }

  for (const project of checkList(data.projects.projects, 'projects', ['name', 'companyId', 'summary', 'tech'])) {
    check(roles.some((role) => role.id === project.companyId), `projects[${project.id}]: unknown companyId "${project.companyId}"`);
    checkUrl(project.repoUrl, `projects[${project.id}]`);
    checkUrl(project.demoUrl, `projects[${project.id}]`);
  }

  for (const category of checkList(data.skills.categories, 'skills', ['name', 'highlights', 'groups'])) {
    for (const group of category.groups) for (const skill of group.skills) checkIcon(skill.icon, `skills: ${skill.name}`);
  }

  for (const item of checkList(data.certifications.certifications, 'certifications', ['name', 'issuer', 'type', 'category'])) {
    const where = `certifications[${item.id}]`;
    check(['certification', 'course'].includes(item.type), `${where}: type must be "certification" or "course"`);
    checkDate(item.issueDate, where);
    checkDate(item.expirationDate, where);
    checkUrl(item.credentialUrl, where);
    checkPath(item.file, where);
    checkPath(item.image, where);
    checkIcon(item.icon, where);
  }

  for (const item of checkList(data.achievements.achievements, 'achievements', ['title'])) {
    checkDate(item.date, `achievements[${item.id}]`);
    checkUrl(item.url, `achievements[${item.id}]`);
    checkPath(item.image, `achievements[${item.id}]`);
  }

  checkList(data.education.education, 'education', ['degree', 'institution']);
  checkList(data.navigation.items, 'navigation', ['label']);
}

const html = readFileSync(join(root, 'index.html'), 'utf8');
for (const [, path] of html.matchAll(/(?:href|src)="(?!https?:|#|mailto:)([^"#]+)/g)) checkPath(path, 'index.html');
checkPath('assets/images/og.png', 'index.html og:image');

warnings.forEach((message) => console.warn(`warning: ${message}`));
errors.forEach((message) => console.error(`error: ${message}`));
console.log(errors.length ? `${errors.length} error(s)` : 'Content and asset checks passed.');
process.exit(errors.length ? 1 : 0);
