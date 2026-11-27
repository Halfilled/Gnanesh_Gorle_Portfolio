export type CubeFace = 'front' | 'right' | 'left' | 'top' | 'back' | 'bottom' | 'hero';

export const TRADITIONAL_COLORS = {
  green: '#009B48',  // Front (+Z): ABOUT
  yellow: '#FFD500', // Bottom (-Y): PROJECTS
  blue: '#0046AD',   // Back (-Z): SKILLS
  white: '#FFFFFF',  // Top (+Y): EDUCATION
  red: '#B71234',    // Right (+X): ACHIEVEMENTS
  orange: '#FF5800', // Left (-X): CONTACT
  core: '#111112',   // Black core plastic
};

export const FACE_CONFIGS: Record<CubeFace, { name: CubeFace; label: string; section: string; color: string; euler: [number, number, number] }> = {
  hero: {
    name: 'hero',
    label: 'Overview',
    section: 'Home',
    color: '#0B0B0A',
    euler: [-0.35, 0.55, 0],
  },
  front: {
    name: 'front',
    label: 'ABOUT',
    section: '01 / About Me',
    color: TRADITIONAL_COLORS.green,
    euler: [0, 0, 0],
  },
  back: {
    name: 'back',
    label: 'SKILLS',
    section: '02 / Skills',
    color: TRADITIONAL_COLORS.blue,
    euler: [0, Math.PI, 0],
  },
  bottom: {
    name: 'bottom',
    label: 'PROJECTS',
    section: '03 / Projects',
    color: TRADITIONAL_COLORS.yellow,
    euler: [-Math.PI / 2, 0, 0],
  },
  right: {
    name: 'right',
    label: 'ACHIEVEMENTS',
    section: '04 / Achievements',
    color: TRADITIONAL_COLORS.red,
    euler: [0, -Math.PI / 2, 0],
  },
  top: {
    name: 'top',
    label: 'EDUCATION',
    section: '05 / Education',
    color: TRADITIONAL_COLORS.white,
    euler: [Math.PI / 2, 0, 0],
  },
  left: {
    name: 'left',
    label: 'CONTACT',
    section: '06 / Contact',
    color: TRADITIONAL_COLORS.orange,
    euler: [0, Math.PI / 2, 0],
  },
};
