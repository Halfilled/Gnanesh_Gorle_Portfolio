import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Layers, ArrowUpRight, CheckCircle2, Rotate3d, Compass } from 'lucide-react';

/* ==========================================================================
   SKILLS DATA (EXACTLY THE 14 USER-SPECIFIED SKILLS ACROSS 4 CATEGORIES)
   ========================================================================== */

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming and Development' | 'Databases' | 'Computer Science Fundamentals' | 'Tools';
  shortCode: string;
  description: string;
  projects: string[];
  projectApplication: string;
  accentColor: string;
  // 3D Sculpture Spatial Coordinates & Irregular Rotation Angles:
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  width: number;
  height: number;
  // Translucent Glass & Specular Art Palette:
  gradient: string;
  glowColor: string;
  // Independent Floating Motion:
  floatDuration: number;
  floatDelay: number;
  driftX: number;
  driftY: number;
  driftZ: number;
  driftRot: number;
  renderLogo: (isWarmIvory?: boolean) => React.ReactNode;
}

export const SKILLS_LIST: SkillItem[] = [
  // 1. Python (Front hero card)
  {
    id: 'python',
    name: 'Python',
    category: 'Programming and Development',
    shortCode: 'PY',
    description: 'Core programming language used for building scalable backend services, solving 400+ algorithmic challenges, and engineering intelligent AI automation workflows.',
    projects: ['AI-Based Security Analyst', 'CampusGig', 'Algorithmic Solutions'],
    projectApplication: 'Engineered core RESTful backend services, heuristic threat scanning pipelines, Google Gemini AI integration, and solved 400+ LeetCode problems.',
    accentColor: '#3776AB',
    x: -160,
    y: -190,
    z: 20,
    rotX: 8,
    rotY: -8,
    rotZ: -2,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 80% 20%, rgba(255, 120, 0, 0.65) 0%, rgba(247, 223, 30, 0.35) 40%, rgba(18, 12, 10, 0.92) 100%)',
    glowColor: '#FF7800',
    floatDuration: 5.4,
    floatDelay: 0.1,
    driftX: 6,
    driftY: -12,
    driftZ: 14,
    driftRot: 2.5,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M63.086 5.01c-13.82 0-25.045 2.14-25.045 13.916v10.37h25.474v3.457H26.353C14.577 32.753 5 40.59 5 54.41c0 13.82 8.01 22.147 21.83 22.147h7.242v-10.37c0-11.776 10.155-21.83 21.93-21.83h25.045V32.753h-25.045c-1.92 0-3.457-1.537-3.457-3.457V7.9c0-1.92 1.537-2.89 3.457-2.89h10.37V5.01zm-9.01 7.242c2.094 0 3.792 1.698 3.792 3.792s-1.698 3.792-3.792 3.792c-2.094 0-3.792-1.698-3.792-3.792s1.698-3.792 3.792-3.792z" fill="#3776AB"/>
        <path d="M64.914 122.99c13.82 0 25.045-2.14 25.045-13.916v-10.37H64.485V95.247h37.162C113.423 95.247 123 87.41 123 73.59c0-13.82-8.01-22.147-21.83-22.147h-7.242v10.37c0 11.776-10.155 21.83-21.93 21.83H46.953v11.604h25.045c1.92 0 3.457 1.537 3.457 3.457v21.4c0 1.92-1.537 2.89-3.457 2.89h-10.37v-.004zm9.01-7.242c-2.094 0-3.792-1.698-3.792-3.792s1.698-3.792 3.792-3.792 3.792 1.698 3.792 3.792-1.698 3.792-3.792 3.792z" fill="#FFD438"/>
      </svg>
    )
  },

  // 2. Java (Top tilted standing plane)
  {
    id: 'java',
    name: 'Java',
    category: 'Programming and Development',
    shortCode: 'JV',
    description: 'Robust object-oriented programming foundation, core software architecture, design patterns, and high-performance algorithmic execution.',
    projects: ['Academic Coursework Platforms', 'Algorithmic Problem Solving'],
    projectApplication: 'Implemented class hierarchies, collections data handling, multithreaded routines, and complex algorithmic puzzle solvers.',
    accentColor: '#EA2D2E',
    x: 0,
    y: -190,
    z: -15,
    rotX: 8,
    rotY: 0,
    rotZ: 0,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 30% 70%, rgba(234, 45, 46, 0.65) 0%, rgba(213, 54, 12, 0.4) 45%, rgba(20, 8, 8, 0.92) 100%)',
    glowColor: '#EA2D2E',
    floatDuration: 6.2,
    floatDelay: 1.2,
    driftX: -8,
    driftY: 10,
    driftZ: -12,
    driftRot: -3.0,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M48.5 99.5c16.2 3.4 34.5 3.5 48.7-2.3 0 0-7.3 5.4-23.7 7.7-18.4 2.5-25-5.4-25-5.4zm-6.2-14.7c18.5 4.3 46.2 4.4 65.5-2.7 0 0-9.8 6.9-31.9 9.8-24.8 3.2-33.6-7.1-33.6-7.1zm22.4-23.2s-10.4 10.4-1.2 14.8c11.5 5.5 24.2-3.1 24.2-3.1s-5.8 2.3-13.8.3c-7.9-2.1-9.2-12-9.2-12zm25-18.4c5.1 6 3 11.2 3 11.2s-1.8-6.1-8.2-10c-6.7-4.1-15.6-5.8-23.8-3.7 0 0 11.2-4.1 29 2.5zm-33.3 52.8c-1.8 1.4-2.8 2.6-2.8 2.6s1.6-.7 4.5-1.4c21.2-5.4 34.4-15.7 34.4-15.7s-7.8 4.4-36.1 14.5zm19.6-69.2s9.2 6.5-1.1 17.6c-12.8 13.9-2.9 22.8-2.9 22.8s-7.8-8.9 1.1-17.7c9-8.9 2.9-22.7 2.9-22.7z" fill="#D5360C"/>
        <path d="M72.2 44.1s10.4 4.8 2 15.3c-10.5 13.2 4.5 20.3 4.5 20.3s-9.4-7.4-2.8-15.8c6.6-8.4-3.7-19.8-3.7-19.8zm-41 68.6c19.5 4.5 54.4 4.7 77.2-3.2 0 0-11.6 8.2-37.7 11.6-29.3 3.8-39.5-8.4-39.5-8.4z" fill="#007396"/>
      </svg>
    )
  },

  // 3. HTML (Middle horizontal cantilever deck)
  {
    id: 'html',
    name: 'HTML',
    category: 'Programming and Development',
    shortCode: 'H5',
    description: 'Used to structure web pages and build the accessible frontend architecture of modern web applications.',
    projects: ['CampusGig', 'Appointment System', 'Portfolio Website'],
    projectApplication: 'Constructed accessible HTML5 templates, clean semantic DOM structures, form validation wrappers, and SEO-compliant document layouts.',
    accentColor: '#E44D26',
    x: 160,
    y: -190,
    z: 20,
    rotX: 8,
    rotY: 8,
    rotZ: 2,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 50% 30%, rgba(241, 101, 41, 0.65) 0%, rgba(228, 77, 38, 0.4) 50%, rgba(18, 10, 6, 0.92) 100%)',
    glowColor: '#F16529',
    floatDuration: 4.8,
    floatDelay: 0.7,
    driftX: 8,
    driftY: -8,
    driftZ: 10,
    driftRot: 2.0,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M19 113.8L8.6 0h110.8l-10.4 113.7L64.2 128 19 113.8z" fill="#E44D26"/>
        <path d="M64 117.8l36.5-11.4 8.7-95.2H64v106.6z" fill="#F16529"/>
        <path d="M64 52.2H47.1l-1.2-13.6H64V25.2H32.4l3.5 40.5H64V52.2zm0 37.6l-.2.1-15.5-4.2-1-11.2H33.8l1.9 22.2 28.3 7.8V89.8z" fill="#EBEBEB"/>
        <path d="M64 52.2h16.9l-1.6 17.9-15.3 4.1v13.5l27.5-7.6 3.7-41.5H64v13.6zm0-27v13.4h32.2l1.2-13.4H64z" fill="#FFFFFF"/>
      </svg>
    )
  },

  // 4. CSS (Right angled vertical wing)
  {
    id: 'css',
    name: 'CSS',
    category: 'Programming and Development',
    shortCode: 'C3',
    description: 'Modern CSS architecture utilizing Flexbox, CSS Grid, utility abstractions with Tailwind CSS, and GPU-accelerated motion.',
    projects: ['Personal Portfolio', 'CampusGig UI', 'Appointment System Views'],
    projectApplication: 'Architected responsive mobile-first layouts, dark/ivory themes, tailored UI cards, fluid CSS Grid systems, and micro-interactions.',
    accentColor: '#1572B6',
    x: -240,
    y: -65,
    z: -20,
    rotX: -4,
    rotY: -10,
    rotZ: -2,
    width: 136,
    height: 92,
    gradient: 'linear-gradient(135deg, rgba(0, 242, 254, 0.65) 0%, rgba(243, 85, 218, 0.5) 45%, rgba(10, 15, 30, 0.94) 100%)',
    glowColor: '#00F2FE',
    floatDuration: 6.8,
    floatDelay: 2.1,
    driftX: 12,
    driftY: 8,
    driftZ: 16,
    driftRot: -3.5,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M19 113.8L8.6 0h110.8l-10.4 113.7L64.2 128 19 113.8z" fill="#1572B6"/>
        <path d="M64 117.8l36.5-11.4 8.7-95.2H64v106.6z" fill="#33A9DC"/>
        <path d="M64 52.2H47.1l-1.2-13.6H64V25.2H32.4l3.5 40.5H64V52.2zm0 37.6l-.2.1-15.5-4.2-1-11.2H33.8l1.9 22.2 28.3 7.8V89.8z" fill="#EBEBEB"/>
        <path d="M80.9 52.2l-1.6 17.9-15.3 4.1v13.5l27.5-7.6 3.7-41.5H64v13.6h16.9zm15.3-27H64v13.4h33.4l-1.2-13.4z" fill="#FFFFFF"/>
      </svg>
    )
  },

  // 5. JavaScript (Left angled wing)
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming and Development',
    shortCode: 'JS',
    description: 'Dynamic client-side scripting, event loops, DOM orchestration, and modern ES6+ interactivity for fluid user experiences.',
    projects: ['CampusGig', 'Appointment System Interactivity'],
    projectApplication: 'Built client-side data filtering, asynchronous HTTP requests using Fetch/Axios, dynamic calendar interactions, and modal dialogs.',
    accentColor: '#F7DF1E',
    x: -80,
    y: -65,
    z: 25,
    rotX: 4,
    rotY: -5,
    rotZ: -1,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 70% 30%, rgba(247, 223, 30, 0.6) 0%, rgba(255, 170, 0, 0.35) 40%, rgba(18, 18, 8, 0.92) 100%)',
    glowColor: '#F7DF1E',
    floatDuration: 5.1,
    floatDelay: 1.8,
    driftX: -10,
    driftY: -10,
    driftZ: 12,
    driftRot: 3.0,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <rect width="128" height="128" rx="20" fill="#F7DF1E"/>
        <path d="M38.8 103.5c4.7 2.7 10.3 4.5 16.5 4.5 9.7 0 15.6-4.8 15.6-13.8V42h-13v52.2c0 4.1-2.4 6.3-6.5 6.3-3.2 0-5.8-1-7.8-2.3l-4.8 5.3zm42.7-3.2c5.6 3.4 12.8 5.7 19.8 5.7 11.2 0 17.5-5.6 17.5-14.7 0-8.9-5.3-13.4-14.7-17.4l-3.8-1.6c-6.2-2.7-9-5.1-9-9.3 0-4.1 3.2-7 8.3-7 4.9 0 9.2 1.9 12.5 4.1l4.4-6.8c-4.4-2.8-10.3-4.4-16.7-4.4-11.8 0-17.7 6.4-17.7 14.5 0 8.4 5.3 13.2 13.9 16.9l3.7 1.6c6.8 2.9 9.8 5.6 9.8 10.1 0 4.7-3.9 7.7-10 7.7-5.9 0-11.2-2.3-15.1-5.1l-4.6 6.3z" fill="#101010"/>
      </svg>
    )
  },

  // 6. Flask (Bottom shelf plane)
  {
    id: 'flask',
    name: 'Flask',
    category: 'Programming and Development',
    shortCode: 'FL',
    description: 'Python-based web micro-framework for building lightweight REST APIs, modular blueprints, and Gemini AI serving.',
    projects: ['AI-Based Security Analyst', 'CampusGig Microservices'],
    projectApplication: 'Engineered lightweight REST API endpoints, security rule engines, modular blueprints, and integrated Gemini AI for automated risk analysis.',
    accentColor: '#D5360C',
    x: 80,
    y: -65,
    z: -15,
    rotX: -4,
    rotY: 5,
    rotZ: 1,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 40% 60%, rgba(213, 54, 12, 0.6) 0%, rgba(255, 90, 40, 0.4) 45%, rgba(22, 8, 6, 0.92) 100%)',
    glowColor: '#D5360C',
    floatDuration: 5.9,
    floatDelay: 0.5,
    driftX: 8,
    driftY: 12,
    driftZ: -10,
    driftRot: -2.0,
    renderLogo: (isWarmIvory) => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M54 18h20v14H54V18zm6 18h8v24h-8V36z" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
        <path d="M38 108c-8 0-14-6-14-14 0-4 1.5-8 4.2-11.2L52 46h24l23.8 36.8c2.7 3.2 4.2 7.2 4.2 11.2 0 8-6 14-14 14H38z" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="rgba(213, 54, 12, 0.25)"/>
        <circle cx="56" cy="88" r="4" fill="#D5360C"/>
        <circle cx="72" cy="80" r="5" fill="#D5360C"/>
        <circle cx="62" cy="74" r="3" fill="#D5360C"/>
        <path d="M34 94c6-4 18-4 30 0s18 4 30 0" stroke="#D5360C" strokeWidth="4" strokeLinecap="round"/>
      </svg>
    )
  },

  // 7. Django (Upper-left canted slab)
  {
    id: 'django',
    name: 'Django',
    category: 'Programming and Development',
    shortCode: 'DJ',
    description: 'Batteries-included Python web framework powering robust MVC patterns, secure ORM data layers, and automated administrative interfaces.',
    projects: ['Academic Appointment System'],
    projectApplication: 'Built dynamic faculty-student scheduling hubs, role-based authorization guards, administrative portals, and structured relational migrations.',
    accentColor: '#092E20',
    x: 240,
    y: -65,
    z: 20,
    rotX: 4,
    rotY: 10,
    rotZ: 2,
    width: 136,
    height: 92,
    gradient: 'linear-gradient(135deg, rgba(12, 75, 51, 0.65) 0%, rgba(0, 230, 150, 0.4) 40%, rgba(5, 20, 15, 0.94) 100%)',
    glowColor: '#00E696',
    floatDuration: 6.4,
    floatDelay: 2.8,
    driftX: 10,
    driftY: -6,
    driftZ: -14,
    driftRot: 2.0,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <rect width="128" height="128" rx="24" fill="#0C4B33"/>
        <path d="M68 28h18v48c0 14-8 22-22 22-5 0-10-1-13-3l4-14c2 1 4 2 7 2 5 0 8-3 8-9V28zm-38 31h18v16c-3-2-7-3-11-3-9 0-15 7-15 17s6 17 15 17c4 0 8-1 11-3v14c-4 2-9 3-15 3-19 0-31-13-31-31 0-18 12-30 28-30z" fill="#E6D5BD"/>
      </svg>
    )
  },

  // 8. MySQL (Lower-left tilted facet)
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Databases',
    shortCode: 'MY',
    description: 'Structured relational database management system for normalized schemas, relational foreign key constraints, and indexed querying.',
    projects: ['Appointment System', 'Database Design Practicum'],
    projectApplication: 'Designed normalized 3NF relational schemas, multi-table joins, primary/foreign key relationships, and stored query triggers.',
    accentColor: '#00758F',
    x: -240,
    y: 65,
    z: 15,
    rotX: -4,
    rotY: -10,
    rotZ: -2,
    width: 136,
    height: 92,
    gradient: 'linear-gradient(140deg, rgba(0, 117, 143, 0.6) 0%, rgba(242, 145, 17, 0.4) 45%, rgba(10, 18, 28, 0.92) 100%)',
    glowColor: '#00758F',
    floatDuration: 5.6,
    floatDelay: 1.5,
    driftX: -6,
    driftY: 14,
    driftZ: 15,
    driftRot: -2.5,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M110 50c-4-14-16-24-30-24-9 0-17 4-22 10-6-3-13-5-20-4-15 1-27 12-28 27-1 12 6 23 17 28 6 3 14 3 20 1 8 7 20 9 30 5 13-5 21-17 21-30 0-4-1-9-3-13z" fill="#00758F"/>
        <path d="M78 42c8 0 16 5 19 13 3 8 1 17-4 23-5 6-13 8-20 6 7-6 10-16 7-25-1-6-5-12-10-16 3-1 6-1 8-1z" fill="#F29111"/>
        <circle cx="48" cy="52" r="3" fill="#FFFFFF"/>
      </svg>
    )
  },

  // 9. PostgreSQL (Rear-right angled face)
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Databases',
    shortCode: 'PG',
    description: 'Enterprise-grade relational database with strict transactional guarantees, advanced indexing, and complex relational querying.',
    projects: ['CampusGig Platform'],
    projectApplication: 'Engineered student gig data models with strict ACID transactions, complex foreign key constraints, and index optimizations for gig search.',
    accentColor: '#336791',
    x: -80,
    y: 65,
    z: -20,
    rotX: 4,
    rotY: -5,
    rotZ: -1,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 30% 30%, rgba(51, 103, 145, 0.65) 0%, rgba(100, 180, 255, 0.4) 50%, rgba(10, 18, 32, 0.92) 100%)',
    glowColor: '#336791',
    floatDuration: 6.0,
    floatDelay: 0.9,
    driftX: -12,
    driftY: 8,
    driftZ: 8,
    driftRot: 3.0,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M64 12c-26 0-42 16-42 38 0 14 7 26 18 33-1 3-3 8-8 12-2 2-3 4-1 6 2 2 5 2 7 1 8-3 15-8 19-14 2 0 5 1 7 1 26 0 42-16 42-38s-16-39-42-39z" fill="#336791"/>
        <path d="M52 44c0-3 3-6 8-6s8 3 8 6-3 6-8 6-8-3-8-6zm24 0c0-3 3-6 8-6s8 3 8 6-3 6-8 6-8-3-8-6z" fill="#FFFFFF"/>
        <path d="M46 72c6 8 14 12 24 12s18-4 24-12" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/>
        <path d="M38 52c-4 8-3 18 2 25" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
        <path d="M90 52c4 8 3 18-2 25" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    )
  },

  // 10. Data Structures and Algorithms (Top-rear crown face)
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'Computer Science Fundamentals',
    shortCode: 'DSA',
    description: 'Deep theoretical and applied problem-solving foundation with 400+ LeetCode problems solved across trees, graphs, dynamic programming, and heaps.',
    projects: ['400+ LeetCode Challenges', 'CampusGig Engine Optimization'],
    projectApplication: 'Implemented graph traversals (BFS/DFS), dynamic programming tables, binary search trees, and heap prioritizations for high performance.',
    accentColor: '#D5360C',
    x: 80,
    y: 65,
    z: 25,
    rotX: -4,
    rotY: 5,
    rotZ: 1,
    width: 136,
    height: 92,
    gradient: 'linear-gradient(135deg, rgba(213, 54, 12, 0.55) 0%, rgba(230, 213, 189, 0.3) 40%, rgba(15, 15, 20, 0.94) 100%)',
    glowColor: '#D5360C',
    floatDuration: 7.2,
    floatDelay: 3.1,
    driftX: 6,
    driftY: -10,
    driftZ: -12,
    driftRot: 2.0,
    renderLogo: (isWarmIvory) => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <line x1="64" y1="28" x2="36" y2="64" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="4" opacity="0.6"/>
        <line x1="64" y1="28" x2="92" y2="64" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="4" opacity="0.6"/>
        <line x1="36" y1="64" x2="22" y2="102" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="4" opacity="0.6"/>
        <line x1="36" y1="64" x2="52" y2="102" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="4" opacity="0.6"/>
        <line x1="92" y1="64" x2="78" y2="102" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="4" opacity="0.6"/>
        <line x1="92" y1="64" x2="106" y2="102" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="4" opacity="0.6"/>
        <circle cx="64" cy="28" r="14" fill="#D5360C" stroke={isWarmIvory ? '#101010' : '#E6D5BD'} strokeWidth="3"/>
        <circle cx="36" cy="64" r="12" fill={isWarmIvory ? '#101010' : '#E6D5BD'} stroke="#D5360C" strokeWidth="3"/>
        <circle cx="92" cy="64" r="12" fill={isWarmIvory ? '#101010' : '#E6D5BD'} stroke="#D5360C" strokeWidth="3"/>
        <circle cx="22" cy="102" r="9" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
        <circle cx="52" cy="102" r="9" fill="#D5360C"/>
        <circle cx="78" cy="102" r="9" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
        <circle cx="106" cy="102" r="9" fill="#D5360C"/>
      </svg>
    )
  },

  // 11. Object-Oriented Programming (Rear foundation face)
  {
    id: 'oop',
    name: 'Object-Oriented Programming',
    category: 'Computer Science Fundamentals',
    shortCode: 'OOP',
    description: 'Solid architectural discipline applying encapsulation, inheritance, polymorphism, abstraction, and SOLID design patterns.',
    projects: ['CampusGig Backend', 'Appointment System Models'],
    projectApplication: 'Architected reusable service classes, abstract base interfaces, polymorphic validation rules, and encapsulated business entities.',
    accentColor: '#D5360C',
    x: 240,
    y: 65,
    z: -15,
    rotX: 4,
    rotY: 10,
    rotZ: 2,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 70% 70%, rgba(230, 213, 189, 0.5) 0%, rgba(213, 54, 12, 0.35) 45%, rgba(20, 15, 12, 0.94) 100%)',
    glowColor: '#E6D5BD',
    floatDuration: 5.3,
    floatDelay: 1.4,
    driftX: -8,
    driftY: 12,
    driftZ: -10,
    driftRot: -2.5,
    renderLogo: (isWarmIvory) => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <rect x="24" y="24" width="80" height="80" rx="16" fill="rgba(213, 54, 12, 0.18)" stroke="#D5360C" strokeWidth="4"/>
        <rect x="40" y="40" width="48" height="48" rx="10" fill={isWarmIvory ? '#101010' : '#E6D5BD'} stroke={isWarmIvory ? '#E6D5BD' : '#101010'} strokeWidth="3"/>
        <circle cx="64" cy="64" r="10" fill="#D5360C"/>
        <circle cx="24" cy="24" r="6" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
        <circle cx="104" cy="24" r="6" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
        <circle cx="24" cy="104" r="6" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
        <circle cx="104" cy="104" r="6" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
        <path d="M64 12v12M64 104v12M12 64h12M104 64h12" stroke="#D5360C" strokeWidth="4" strokeLinecap="round"/>
      </svg>
    )
  },

  // 12. GitHub (Rear-left wing)
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    shortCode: 'GH',
    description: 'Version control workflows, collaborative feature branch management, pull requests, issue tracking, and repository governance.',
    projects: ['All Open Source & Production Repositories'],
    projectApplication: 'Managed branching models, automated pull request workflows, peer code reviews, release tags, and collaborative repository structures.',
    accentColor: '#101010',
    x: -160,
    y: 190,
    z: -15,
    rotX: -8,
    rotY: -8,
    rotZ: -2,
    width: 136,
    height: 92,
    gradient: 'linear-gradient(135deg, rgba(80, 80, 90, 0.6) 0%, rgba(255, 255, 255, 0.25) 40%, rgba(12, 12, 15, 0.95) 100%)',
    glowColor: '#FFFFFF',
    floatDuration: 6.7,
    floatDelay: 2.4,
    driftX: 14,
    driftY: 6,
    driftZ: -8,
    driftRot: 3.0,
    renderLogo: (isWarmIvory) => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M64 8C32.96 8 8 32.96 8 64c0 24.84 16.1 45.9 38.44 53.34 2.8.52 3.82-1.22 3.82-2.7 0-1.34-.06-5.78-.08-10.5-15.58 3.38-18.86-6.62-18.86-6.62-2.54-6.48-6.22-8.2-6.22-8.2-5.08-3.48.38-3.4.38-3.4 5.62.4 8.58 5.78 8.58 5.78 5 8.56 13.1 6.08 16.3 4.66.5-3.62 1.96-6.08 3.56-7.48-12.44-1.42-25.52-6.22-25.52-27.7 0-6.12 2.18-11.12 5.78-15.04-.58-1.42-2.5-7.12.56-14.84 0 0 4.7-1.5 15.4 5.74 4.48-1.24 9.28-1.86 14.04-1.88 4.76.02 9.56.64 14.06 1.88 10.68-7.26 15.36-5.74 15.36-5.74 3.08 7.72 1.16 13.42.58 14.84 3.6 3.92 5.76 8.92 5.76 15.04 0 21.54-13.1 26.26-25.6 27.64 2.02 1.74 3.82 5.16 3.82 10.42 0 7.52-.06 13.58-.06 15.44 0 1.5 1 3.26 3.86 2.7C103.92 109.86 120 88.82 120 64c0-31.04-24.96-56-56-56z" fill={isWarmIvory ? '#101010' : '#E6D5BD'}/>
      </svg>
    )
  },

  // 13. VS Code (Rear hero plane)
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    shortCode: 'VSC',
    description: 'Primary integrated development environment configured with custom linters, debuggers, virtual environment runners, and extension tooling.',
    projects: ['Daily Full-Stack Engineering'],
    projectApplication: 'Configured multi-target breakpoints, Python venv environments, ESLint/Prettier formatters, and GitLens source tracking.',
    accentColor: '#007ACC',
    x: 0,
    y: 190,
    z: 20,
    rotX: -8,
    rotY: 0,
    rotZ: 0,
    width: 136,
    height: 92,
    gradient: 'radial-gradient(ellipse at 50% 20%, rgba(0, 122, 204, 0.65) 0%, rgba(31, 156, 240, 0.4) 40%, rgba(8, 16, 28, 0.94) 100%)',
    glowColor: '#007ACC',
    floatDuration: 5.7,
    floatDelay: 0.3,
    driftX: 4,
    driftY: -14,
    driftZ: -10,
    driftRot: -2.0,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <path d="M96.5 12.3l-51 38.8-24.7-19-12.8 6.1v80.6l12.8 6.1 24.7-19 51 38.8 23.5-11.4V23.7L96.5 12.3zm-64 73.1V43.6l18.4 14.9-18.4 26.9zm67 19.3L54.3 64 99.5 24.3v79.4z" fill="#007ACC"/>
        <path d="M99.5 24.3L54.3 64l45.2 40.7V24.3z" fill="#1F9CF0"/>
      </svg>
    )
  },

  // 14. Postman (Top crest plane)
  {
    id: 'postman',
    name: 'Postman',
    category: 'Tools',
    shortCode: 'PM',
    description: 'REST API design, automated endpoint validation, request chaining, mock servers, and automated integration test collections.',
    projects: ['CampusGig REST APIs', 'Security Analyst Endpoints'],
    projectApplication: 'Created automated integration test suites, validated JSON schema assertions, simulated mock auth headers, and chained API requests.',
    accentColor: '#FF6C37',
    x: 160,
    y: 190,
    z: -15,
    rotX: -8,
    rotY: 8,
    rotZ: 2,
    width: 136,
    height: 92,
    gradient: 'linear-gradient(135deg, rgba(255, 108, 55, 0.65) 0%, rgba(255, 180, 120, 0.4) 45%, rgba(25, 12, 8, 0.92) 100%)',
    glowColor: '#FF6C37',
    floatDuration: 6.5,
    floatDelay: 1.7,
    driftX: 10,
    driftY: -10,
    driftZ: 16,
    driftRot: 2.5,
    renderLogo: () => (
      <svg viewBox="0 0 128 128" className="w-10 h-10" fill="none">
        <circle cx="64" cy="64" r="56" fill="#FF6C37"/>
        <path d="M42 66c0-12 10-22 22-22s22 10 22 22-10 22-22 22c-5 0-9-1-13-4l-11 4 4-11c-1-3-2-7-2-11z" fill="#FFFFFF"/>
        <circle cx="56" cy="62" r="3.5" fill="#FF6C37"/>
        <circle cx="72" cy="62" r="3.5" fill="#FF6C37"/>
        <path d="M58 74c2 2 4 3 6 3s4-1 6-3" stroke="#FF6C37" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    )
  }
];

export const SkillsMuseumSection: React.FC = () => {
  // Selected skill state
  const [selectedSkillIndex, setSelectedSkillIndex] = useState<number>(0);

  // Responsive scale factor for 3D sculpture
  const [scaleFactor, setScaleFactor] = useState<number>(1);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window === 'undefined') return;
      if (window.innerWidth < 640) {
        setScaleFactor(0.62);
      } else if (window.innerWidth < 1024) {
        setScaleFactor(0.82);
      } else {
        setScaleFactor(1.0);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 3D Camera / Stage Perspective angles (clean, non-overlapping perspective)
  const [displayRotY, setDisplayRotY] = useState<number>(-6);
  const [displayRotX, setDisplayRotX] = useState<number>(8);
  const [displayRotZ] = useState<number>(0);

  // Hover & interaction states
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Animation loop & physics refs
  const animFrameRef = useRef<number | null>(null);
  const rotYRef = useRef<number>(-6);
  const rotXRef = useRef<number>(8);
  const isHoveredRef = useRef<boolean>(false);
  const mousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 }); // -1 to +1 relative to center

  // Drag interaction refs
  const isDraggingRef = useRef<boolean>(false);
  const dragStartPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStartRotRef = useRef<{ x: number; y: number }>({ x: 8, y: -6 });
  const hasDraggedRef = useRef<boolean>(false);

  const selectedSkill = SKILLS_LIST[selectedSkillIndex];

  // Select a specific card
  const selectSkill = useCallback((index: number) => {
    setSelectedSkillIndex(index);
  }, []);

  // Main 60fps Animation Loop for dynamic 3D drift & perspective
  useEffect(() => {
    let lastTime = performance.now();

    const renderLoop = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      if (!isDraggingRef.current) {
        if (isHoveredRef.current) {
          // Subtle, non-overlapping perspective tracking
          const targetRotY = -6 + mousePosRef.current.x * 12;
          const targetRotX = 8 - mousePosRef.current.y * 10;
          rotYRef.current += (targetRotY - rotYRef.current) * 0.08;
          rotXRef.current += (targetRotX - rotXRef.current) * 0.08;
        } else {
          // Slow, graceful zero-gravity ambient drift
          const t = time * 0.0008;
          const ambientY = -6 + Math.sin(t) * 3;
          const ambientX = 8 + Math.cos(t * 0.8) * 2;
          rotYRef.current += (ambientY - rotYRef.current) * 0.05;
          rotXRef.current += (ambientX - rotXRef.current) * 0.05;
        }

        setDisplayRotY(rotYRef.current);
        setDisplayRotX(rotXRef.current);
      }

      animFrameRef.current = requestAnimationFrame(renderLoop);
    };

    animFrameRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Pointer event handlers for cursor tracking & hover
  const handleStagePointerEnter = () => {
    isHoveredRef.current = true;
    setIsHovered(true);
  };

  const handleStagePointerLeave = () => {
    isHoveredRef.current = false;
    setIsHovered(false);
    mousePosRef.current = { x: 0, y: 0 };
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mousePosRef.current = { x: nx, y: ny };

    if (isDraggingRef.current) {
      const deltaX = e.clientX - dragStartPosRef.current.x;
      const deltaY = e.clientY - dragStartPosRef.current.y;
      if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
        hasDraggedRef.current = true;
      }
      rotYRef.current = dragStartRotRef.current.y + deltaX * 0.45;
      rotXRef.current = Math.max(-45, Math.min(55, dragStartRotRef.current.x - deltaY * 0.35));
      setDisplayRotY(rotYRef.current);
      setDisplayRotX(rotXRef.current);
    }
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only drag when interacting with the background stage, not a card panel
    if ((e.target as HTMLElement).closest('.skill-card-panel')) {
      return;
    }
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartPosRef.current = { x: e.clientX, y: e.clientY };
    dragStartRotRef.current = { x: rotXRef.current, y: rotYRef.current };
  };

  const handleStagePointerUp = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
    }
  };

  const handleCardClick = (index: number, e?: React.SyntheticEvent) => {
    if (e) {
      e.stopPropagation();
    }
    selectSkill(index);
  };

  return (
    <section 
      id="skills" 
      className="relative min-h-screen py-24 lg:py-32 bg-[#D5360C] text-[#E6D5BD] overflow-hidden select-none"
      style={{
        backgroundColor: '#D5360C',
        background: 'radial-gradient(ellipse at 50% 50%, #D5360C 0%, #B82F0A 60%, #821D02 100%)'
      }}
    >
      {/* Warm studio spotlight behind the 3D sculpture */}
      <div 
        className="absolute top-1/2 right-[12%] -translate-y-1/2 w-[850px] h-[850px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(230, 213, 189, 0.22) 0%, rgba(213, 54, 12, 0.08) 55%, transparent 75%)',
          filter: 'blur(75px)'
        }}
      />

      {/* Soft Ivory architectural guidelines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(230, 213, 189, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(230, 213, 189, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* =====================================================================
            TWO-COLUMN COMPOSITION: Left (My Skillset + Projects Brief) / Right (3D Sculpture)
            ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ===================================================================
              LEFT HAND SIDE: "My Skillset" Heading + Selected Skill Brief & Projects
              =================================================================== */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Section Heading matching reference typography */}
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#E6D5BD]/70 font-semibold block mb-1">
                Technical Expertise & Mastery
              </span>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-black tracking-tight text-[#E6D5BD] leading-none drop-shadow-md">
                My Skillset
              </h2>
              <div className="w-24 h-1.5 bg-[#E6D5BD] mt-3 rounded-full opacity-80" />
            </div>

            {/* Quick Skill Selector Strip */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#E6D5BD]/60 font-semibold block">
                Select Skill to Focus in 3D Sculpture:
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                {SKILLS_LIST.map((skill, idx) => {
                  const isCurrent = selectedSkillIndex === idx;
                  return (
                    <button
                      key={skill.id}
                      onClick={() => selectSkill(idx)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#E6D5BD] text-[#101010] shadow-md scale-105 border-2 border-white'
                          : 'bg-black/35 text-[#E6D5BD]/85 hover:bg-black/60 hover:text-white border border-[#E6D5BD]/20'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Skill Information Card */}
            <div 
              key={selectedSkill.id}
              className="p-6 sm:p-7 rounded-3xl bg-[#101010] text-[#E6D5BD] border-2 shadow-2xl space-y-5 transition-all duration-300 relative overflow-hidden animate-in fade-in"
              style={{
                borderColor: selectedSkill.glowColor ? `${selectedSkill.glowColor}90` : 'rgba(230,213,189,0.3)',
                boxShadow: `0 25px 60px -10px rgba(0,0,0,0.85), 0 0 35px ${selectedSkill.glowColor}30`
              }}
            >
              {/* Dynamic Top Accent Stripe matching selected skill color */}
              <div 
                className="absolute top-0 left-0 right-0 h-1.5 transition-colors duration-300"
                style={{ backgroundColor: selectedSkill.glowColor || selectedSkill.accentColor }}
              />
              
              {/* Category Pill + Active Indicator */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#D5360C] text-[#E6D5BD] font-mono text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  <Layers className="w-3.5 h-3.5" />
                  {selectedSkill.category}
                </span>

                <span className="text-xs font-mono text-[#E6D5BD]/70 font-semibold flex items-center gap-1.5">
                  <Rotate3d className="w-3.5 h-3.5 text-[#D5360C]" />
                  {isHovered ? 'Tracking Cursor Tilt' : '3D Sculpture Focused'}
                </span>
              </div>

              {/* Skill Name */}
              <div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#E6D5BD] tracking-tight">
                  {selectedSkill.name}
                </h3>
                <p className="text-sm sm:text-base text-[#E6D5BD]/85 leading-relaxed font-normal mt-2">
                  {selectedSkill.description}
                </p>
              </div>

              {/* Where We Have Used This: Specific Projects */}
              <div className="pt-4 border-t border-white/15 space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#D5360C] font-bold block">
                  Where We Have Used This:
                </span>

                <div className="flex flex-wrap gap-2">
                  {selectedSkill.projects.map((proj, idx) => (
                    <span 
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-white/10 text-[#E6D5BD] border border-[#E6D5BD]/20 font-semibold shadow-sm"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D5360C]" />
                      {proj}
                    </span>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#E6D5BD]/80 font-sans leading-relaxed pt-1">
                  <span className="font-bold text-[#E6D5BD]">Application: </span>
                  {selectedSkill.projectApplication}
                </p>
              </div>

              {/* Action Link to Projects */}
              <div className="pt-2 flex items-center justify-between">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E6D5BD] text-[#101010] hover:bg-[#D5360C] hover:text-[#E6D5BD] text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md group"
                >
                  <span>Inspect Related Work</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D5360C] group-hover:text-[#E6D5BD] transition-colors" />
                </a>

                <span className="text-[11px] font-mono text-[#E6D5BD]/50 font-semibold">
                  {selectedSkillIndex + 1} / {SKILLS_LIST.length}
                </span>
              </div>

            </div>

            {/* Instruction Tip */}
            <p className="text-xs font-mono text-[#E6D5BD]/75 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#E6D5BD]/80 animate-spin" />
              Hover your cursor over the sculpture to rotate it in 3D. Click any card to inspect.
            </p>

          </div>

          {/* ===================================================================
              RIGHT HAND SIDE: 3D Floating Sculpture (Artistic Deconstructivist Collage)
              =================================================================== */}
          <div className="lg:col-span-7 relative flex flex-col items-center">
            
            {/* 3D Stage Container with Realistic Perspective */}
            <div 
              onPointerEnter={handleStagePointerEnter}
              onPointerLeave={handleStagePointerLeave}
              onPointerMove={handleStagePointerMove}
              onPointerDown={handleStagePointerDown}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              className="relative w-full h-[520px] sm:h-[580px] lg:h-[640px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none"
              style={{
                perspective: '1250px',
                perspectiveOrigin: '50% 50%'
              }}
            >
              {/* Dynamic Independent Floating Motion Keyframes for Each Panel */}
              <style>{`
                ${SKILLS_LIST.map((skill, i) => `
                  @keyframes floatPanel_${i} {
                    0% {
                      transform: translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg);
                    }
                    50% {
                      transform: translate3d(${skill.driftX * scaleFactor}px, ${skill.driftY * scaleFactor}px, ${skill.driftZ * scaleFactor}px) rotateX(${skill.driftRot}deg) rotateY(${-skill.driftRot * 0.8}deg) rotateZ(${skill.driftRot * 0.5}deg);
                    }
                    100% {
                      transform: translate3d(${-skill.driftX * 0.5 * scaleFactor}px, ${-skill.driftY * 0.6 * scaleFactor}px, ${-skill.driftZ * 0.4 * scaleFactor}px) rotateX(${-skill.driftRot * 0.5}deg) rotateY(${skill.driftRot * 0.4}deg) rotateZ(${-skill.driftRot * 0.3}deg);
                    }
                  }
                `).join('\n')}
              `}</style>

              {/* 3D Interlocking Sculpture Cluster Container */}
              <div 
                className="relative w-0 h-0 flex items-center justify-center"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${displayRotX}deg) rotateY(${displayRotY}deg) rotateZ(${displayRotZ}deg)`
                }}
              >

                {/* Volumetric Floor Shadow */}
                <div
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: 480 * scaleFactor,
                    height: 240 * scaleFactor,
                    transform: `translateY(${210 * scaleFactor}px) rotateX(85deg)`,
                    background: 'radial-gradient(ellipse, rgba(0,0,0,0.85) 0%, rgba(213,54,12,0.25) 50%, transparent 75%)',
                    filter: 'blur(36px)',
                  }}
                />

                {/* Volumetric Core Glow */}
                <div
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: 340 * scaleFactor,
                    height: 340 * scaleFactor,
                    background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(213,54,12,0.1) 45%, transparent 75%)',
                    filter: 'blur(45px)',
                  }}
                />

                {/* =============================================================
                    THE 14 IRREGULARLY ROTATED RECTANGULAR FLOATING IMAGE PLANES
                    Weightless, gravity-defying, overlapping at different depths
                    ============================================================= */}
                {SKILLS_LIST.map((skill, index) => {
                  const isSelected = selectedSkillIndex === index;
                  const panelW = skill.width * scaleFactor;
                  const panelH = skill.height * scaleFactor;
                  const panelX = skill.x * scaleFactor;
                  const panelY = skill.y * scaleFactor;
                  const panelZ = (skill.z + (isSelected ? 35 : 0)) * scaleFactor;
                  const scale = isSelected ? 1.08 : 1;

                  return (
                    <div
                      key={skill.id}
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: panelW,
                        height: panelH,
                        marginLeft: -panelW / 2,
                        marginTop: -panelH / 2,
                        transform: `translate3d(${panelX}px, ${panelY}px, ${panelZ}px) rotateX(${skill.rotX}deg) rotateY(${skill.rotY}deg) rotateZ(${skill.rotZ}deg) scale(${scale})`,
                        transformStyle: 'preserve-3d',
                        transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                        zIndex: isSelected ? 90 : Math.round(skill.z + 150),
                      }}
                    >
                      {/* Independent floating drift wrapper */}
                      <div
                        onClick={(e) => handleCardClick(index, e)}
                        onPointerDown={(e) => e.stopPropagation()}
                        className={`skill-card-panel relative w-full h-full rounded-2xl cursor-pointer select-none group transition-all duration-300 overflow-hidden ${
                          isSelected 
                            ? 'ring-2 ring-white/95 shadow-[0_30px_70px_-10px_rgba(0,0,0,0.95)]' 
                            : 'hover:ring-1 hover:ring-white/50 shadow-[0_18px_45px_-8px_rgba(0,0,0,0.7)] hover:shadow-[0_28px_60px_-8px_rgba(0,0,0,0.85)]'
                        }`}
                        style={{
                          background: skill.gradient,
                          backdropFilter: 'blur(16px)',
                          WebkitBackdropFilter: 'blur(16px)',
                          border: isSelected ? '2px solid rgba(255,255,255,0.95)' : '1px solid rgba(255, 255, 255, 0.24)',
                          boxShadow: isSelected 
                            ? `0 28px 75px -10px rgba(0,0,0,0.95), 0 0 50px ${skill.glowColor}` 
                            : `0 18px 42px -8px rgba(0,0,0,0.7), 0 0 28px ${skill.glowColor}30`,
                          animation: `floatPanel_${index} ${skill.floatDuration}s ease-in-out ${skill.floatDelay}s infinite alternate`,
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        {/* Soft Diagonal Specular Reflection (Glass Sheen) */}
                        <div 
                          className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-65 transition-opacity"
                          style={{
                            background: 'linear-gradient(120deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.1) 35%, transparent 60%)'
                          }}
                        />

                        {/* Top Specular Edge Glow Line */}
                        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none" />

                        {/* Generative Abstract Fluid Wave Lines */}
                        <div className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-35 transition-opacity overflow-hidden">
                          <svg className="w-full h-full" viewBox="0 0 200 130" fill="none" preserveAspectRatio="none">
                            <path d="M-20 40 C 40 10, 100 80, 220 30" stroke="white" strokeWidth="1.5" strokeOpacity="0.5"/>
                            <path d="M-20 80 C 60 120, 140 20, 220 90" stroke="white" strokeWidth="1" strokeOpacity="0.3"/>
                            <circle cx="160" cy="30" r="35" fill="white" fillOpacity="0.08"/>
                          </svg>
                        </div>

                        {/* Hologram Card Content */}
                        <div className="relative z-10 w-full h-full p-2.5 sm:p-3 flex flex-col justify-between text-[#E6D5BD]">
                          
                          {/* Top Row: Category Identifier & Active Indicator */}
                          <div className="flex items-center justify-between">
                            <span 
                              className="text-[8px] sm:text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider backdrop-blur-md shadow-sm border border-white/20"
                              style={{
                                backgroundColor: isSelected ? '#D5360C' : 'rgba(0, 0, 0, 0.4)',
                                color: isSelected ? '#FFFFFF' : '#E6D5BD'
                              }}
                            >
                              {skill.shortCode}
                            </span>

                            <span 
                              className="text-[7.5px] sm:text-[8px] font-mono font-bold flex items-center gap-1 drop-shadow"
                              style={{ color: isSelected ? '#FFFFFF' : 'rgba(230,213,189,0.7)' }}
                            >
                              {isSelected ? '● ACTIVE' : 'FOCUS'}
                            </span>
                          </div>

                          {/* Center Row: Official Vector Logo & Prominent Title */}
                          <div className="flex flex-col items-center justify-center text-center py-0.5 my-auto">
                            <div 
                              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center p-1.5 border border-white/20 shadow-inner mb-1 backdrop-blur-md transition-transform group-hover:scale-105"
                              style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.35)',
                                boxShadow: `0 0 15px ${skill.glowColor}40`
                              }}
                            >
                              {skill.renderLogo(false)}
                            </div>
                            
                            <h4 className="text-xs sm:text-sm font-serif font-black truncate max-w-full leading-tight tracking-tight drop-shadow-md text-white">
                              {skill.name}
                            </h4>
                            <p className="text-[7.5px] sm:text-[8px] font-mono truncate max-w-full font-semibold mt-0.5 text-[#E6D5BD]/80">
                              {skill.category.split(' ')[0]}
                            </p>
                          </div>

                          {/* Bottom Row: Micro Project Tag & Arrow */}
                          <div className="flex items-center justify-between text-[7px] sm:text-[7.5px] font-mono pt-1 border-t border-white/15">
                            <span className="truncate max-w-[75px] text-[#E6D5BD]/75">
                              {skill.projects[0]}
                            </span>
                            <span className="font-bold text-white transition-transform group-hover:translate-x-0.5">
                              &rarr;
                            </span>
                          </div>

                        </div>

                      </div>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* 3D Navigation Controls bar under the sculpture */}
            <div className="flex items-center gap-3 mt-4 z-20">
              <button
                onClick={() => selectSkill((selectedSkillIndex - 1 + SKILLS_LIST.length) % SKILLS_LIST.length)}
                className="px-4 py-2 rounded-xl bg-black/40 hover:bg-black/70 text-[#E6D5BD] border border-[#E6D5BD]/25 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md hover:scale-105"
                title="Select previous plane"
              >
                ← Prev Plane
              </button>

              <button
                onClick={() => {
                  rotYRef.current = -6;
                  rotXRef.current = 8;
                  setDisplayRotY(-6);
                  setDisplayRotX(8);
                  selectSkill(0);
                }}
                className="px-4 py-2 rounded-xl bg-[#E6D5BD] hover:bg-white text-[#101010] text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md hover:scale-105"
                title="Reset to Python"
              >
                Reset 3D View
              </button>

              <button
                onClick={() => selectSkill((selectedSkillIndex + 1) % SKILLS_LIST.length)}
                className="px-4 py-2 rounded-xl bg-black/40 hover:bg-black/70 text-[#E6D5BD] border border-[#E6D5BD]/25 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md hover:scale-105"
                title="Select next plane"
              >
                Next Plane →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
