import React, { useState, useMemo } from 'react';
import {
  Users,
  Calendar as CalendarIcon,
  Search,
  BookOpen,
  Clock,
  CheckCircle,
  AlertCircle,
  UserX,
  Briefcase,
  FileText,
  ShieldAlert,
  Baby,
  PlusCircle,
  Copy,
  Trash,
  Printer,
  Lock,
  Unlock,
  RotateCcw,
  BarChart2,
  Menu,
  ChevronRight,
  UserCheck,
  Filter,
  Edit3,
  School,
  GraduationCap,
  ArrowRight,
  List,
  Image as ImageIcon,
  CalendarDays,
  Pencil,
  Backpack,
  ClipboardList,
  X,
  MessageCircle,
  Trophy,
  Share2,
} from 'lucide-react';

// --- CONFIGURACIÓN GENERAL ---

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const DAYS_SHORT = ['L', 'M', 'X', 'J', 'V'];

const HOURS_DATA = [
  { label: '09:00 - 09:45', start: '09:00', end: '09:45' },
  { label: '09:45 - 10:30', start: '09:45', end: '10:30' },
  { label: '11:00 - 11:45', start: '11:00', end: '11:45' },
  { label: '11:45 - 12:30', start: '11:45', end: '12:30' },
  { label: '14:15 - 15:15', start: '14:15', end: '15:15' },
  { label: '15:15 - 16:15', start: '15:15', end: '16:15' },
];

const STATUS = {
  FREE: 'free', // Disponible para sustituir (Blanco o Guardia en PDF)
  CLASS: 'class', // Ocupado con clase
  UNAVAILABLE: 'unav', // No disponible
  ASSIGNED: 'assigned', // Ya asignado en la app
};

// --- DATOS PRIMARIA (ORDEN ALFABÉTICO) ---
const TEACHERS_PRIMARIA = [
  {
    id: 15,
    name: 'Álvaro Paris Ortega Bonilla',
    code: 'AORTO',
    shortName: 'Álvaro',
    dept: '3º Ciclo',
    isLastResort: false,
  },
  {
    id: 17,
    name: 'Beatriz De León Ruiz',
    code: 'BLEOO',
    shortName: 'Bea',
    dept: '3º Ciclo',
    isLastResort: false,
  },
  {
    id: 21,
    name: 'Carmen Ibáñez',
    code: 'CARM',
    shortName: 'Carmen',
    dept: 'Infantil/Apoyo',
    isLastResort: false,
  },
  {
    id: 13,
    name: 'David Sagaseta Jiménez',
    code: 'D558',
    shortName: 'David S.',
    dept: 'Ed. Física',
    isLastResort: false,
  },
  {
    id: 22,
    name: 'Diego López',
    code: 'DIEG',
    shortName: 'Diego',
    dept: 'PT y Orientación',
    isLastResort: true,
  },
  {
    id: 1,
    name: 'Felicitación Priego Perete',
    code: 'F854',
    shortName: 'Feli',
    dept: '1º Ciclo',
    isLastResort: false,
  },
  {
    id: 23,
    name: 'Irene Arenas',
    code: 'DANOR',
    shortName: 'Irene',
    dept: 'PT',
    isLastResort: true,
  },
  {
    id: 14,
    name: 'Isabel Peña Escudero',
    code: '1840',
    shortName: 'Isabel',
    dept: '2º Ciclo',
    isLastResort: false,
  },
  {
    id: 18,
    name: 'Ismael Cava Fernandez',
    code: '1307',
    shortName: 'Ismael',
    dept: '3º Ciclo',
    isLastResort: false,
  },
  {
    id: 9,
    name: 'Jose Antonio Utrillas Sánchez',
    code: 'J414',
    shortName: 'Jose A.',
    dept: '2º Ciclo',
    isLastResort: true,
  },
  {
    id: 20,
    name: 'José Manuel Santos Alejano',
    code: 'JOS7',
    shortName: 'Jose M.',
    dept: '3º Ciclo',
    isLastResort: true,
  },
  {
    id: 16,
    name: 'Juan Antonio Alfonso Pizarro',
    code: 'J784',
    shortName: 'Juan A.',
    dept: '3º Ciclo',
    isLastResort: false,
  },
  {
    id: 3,
    name: 'Julia Rodríguez Gutiérrez',
    code: 'J326',
    shortName: 'Julia',
    dept: '1º Ciclo',
    isLastResort: false,
  },
  {
    id: 4,
    name: 'Lorena Moreno Barrigas',
    code: 'L681',
    shortName: 'Lorena',
    dept: '2º Ciclo',
    isLastResort: false,
  },
  {
    id: 12,
    name: 'Mª Belén Hernando Martín',
    code: 'M851',
    shortName: 'Belén',
    dept: 'Música',
    isLastResort: false,
  },
  {
    id: 2,
    name: 'María López',
    code: 'JCABO',
    shortName: 'María',
    dept: '1º Ciclo',
    isLastResort: false,
  },
  {
    id: 19,
    name: 'María Pilar Pérez Fernández',
    code: 'MAR1',
    shortName: 'Pili Pérez',
    dept: '3º Ciclo',
    isLastResort: false,
  },
  {
    id: 5,
    name: 'Nuria Jarillo García',
    code: 'N656',
    shortName: 'Nuria',
    dept: 'Infantil/1º Ciclo',
    isLastResort: false,
  },
  {
    id: 10,
    name: 'Óscar Manuel Molina Márquez',
    code: 'OMOLO',
    shortName: 'Óscar',
    dept: '2º Ciclo',
    isLastResort: false,
  },
  {
    id: 6,
    name: 'Pedro Vega Verdeja',
    code: 'PVEGO',
    shortName: 'Pedro V.',
    dept: '2º Ciclo',
    isLastResort: false,
  },
  {
    id: 8,
    name: 'Pedro Zapata Paredes',
    code: 'PED4',
    shortName: 'Pedro Z.',
    dept: '1º Ciclo',
    isLastResort: false,
  },
  {
    id: 7,
    name: 'Pilar Fuentes Saavedra',
    code: 'P740',
    shortName: 'Pili Fuentes',
    dept: 'Música',
    isLastResort: true,
  },
  {
    id: 11,
    name: 'Rubén Recio Molina',
    code: 'R299',
    shortName: 'Rubén',
    dept: '2º Ciclo',
    isLastResort: false,
  },
];

const COURSES_PRIMARIA = [
  '1º EP-A',
  '1º EP-B',
  '1º EP-C',
  '2º EP-A',
  '2º EP-B',
  '2º EP-C',
  '3º EP-A',
  '3º EP-B',
  '3º EP-C',
  '4º EP-A',
  '4º EP-B',
  '4º EP-C',
  '5º EP-A',
  '5º EP-B',
  '5º EP-C',
  '6º EP-A',
  '6º EP-B',
  '6º EP-C',
];

const TUTORS = {
  '1º EP-A': 'J326',
  '1º EP-B': 'F854',
  '1º EP-C': 'N656',
  '2º EP-A': 'PED4',
  '2º EP-B': 'J414',
  '2º EP-C': 'P740',
  '3º EP-A': 'OMOLO',
  '3º EP-B': 'R299',
  '3º EP-C': 'M851',
  '4º EP-A': '1840',
  '4º EP-B': 'PVEGO',
  '4º EP-C': 'AORTO',
  '5º EP-A': 'J784',
  '5º EP-B': 'BLEOO',
  '5º EP-C': 'L681',
  '6º EP-A': 'JOS7',
  '6º EP-B': '1307',
  '6º EP-C': 'MAR1',
};

const GUARDIAS_DATA = [
  [
    'Bea, Jose, María, Irene, Diego',
    'María, Belén, Carmen',
    'Belén, Irene, Diego',
    'Belén, Irene',
    'Pili, Carmen, Irene, Diego',
    'Feli, Jose, Diego',
  ],
  [
    'Bea',
    'María, Bea',
    'Bea, María, Diego',
    'Jose, Irene',
    'Pili, Irene, Diego',
    'Jose, Pili, Irene',
  ],
  [
    'Pili, Rubén, Irene',
    'Pili, Feli, María',
    'Pili',
    'Jose, Irene, Diego',
    'Jose, Irene',
    'Bea, Belén, Irene',
  ],
  [
    'Belén, Carmen',
    'Belén, Carmen, Irene',
    'Belén, Carmen, Pili',
    'Feli, María, Carmen',
    'Jose, Irene',
    'María, Jose, Irene',
  ],
  [
    'María, Jose, Irene, Diego',
    'Bea, Jose, Diego',
    'María, Jose',
    'María, Belen, Carmen',
    'Carmen, Jose, Rubén',
    'Carmen, Bea, Jose, Irene',
  ],
];

// --- FUNCIONES AUXILIARES (HELPERS) ---

const getSubjectName = (code) => {
  if (!code || typeof code !== 'string') return code;
  if (code.includes('LEN')) return 'Lengua';
  if (code.includes('MAT')) return 'Matemáticas';
  if (code.includes('SOC')) return 'Sociales';
  if (code.includes('NAT')) return 'Naturales';
  if (code.includes('REL')) return 'Religión';
  if (code.includes('EFI')) return 'Ed. Física';
  if (code.includes('CING')) return 'Inglés';
  if (code.includes('MUS')) return 'Música';
  if (code.includes('PLA')) return 'Plástica';
  if (code.includes('VAL')) return 'Valores';
  if (code.includes('PRO')) return 'Proyecto';
  return code;
};

const formatEventTitle = (subName, detail, start, end) => {
  if (!detail) return `Sustitución: ${subName} ${start}-${end}`;
  const cleanDetail = typeof detail === 'string' ? detail : 'Clase';
  const parts = cleanDetail.split(' ');
  if (parts.length > 1) {
    const firstPart = parts[0];
    const possibleSubject = getSubjectName(firstPart);
    if (possibleSubject !== firstPart) {
      const subject = possibleSubject;
      const course = parts.slice(1).join(' ');
      return `${subName} sustituye ${subject} en ${course} ${start}-${end}`;
    }
    if (/\d/.test(firstPart)) {
      return `${subName} sustituye en ${cleanDetail} ${start}-${end}`;
    }
  }
  return `${subName} sustituye en ${cleanDetail} ${start}-${end}`;
};

const generatePrimariaSchedule = () => {
  const s = {};
  TEACHERS_PRIMARIA.forEach((t) => {
    s[t.id] = Array(5)
      .fill(null)
      .map(() => Array(6).fill({ type: STATUS.FREE, detail: 'Disponible' }));
  });

  const setClass = (code, d, h, detail) => {
    const teacher = TEACHERS_PRIMARIA.find((t) => t.code === code);
    if (teacher) s[teacher.id][d][h] = { type: STATUS.CLASS, detail: detail };
  };

  // --- CARGA DE CLASES ---
  setClass('J326', 0, 0, 'NAT2 4ºC');
  setClass('J326', 0, 1, 'REL1 1ºA');
  setClass('J326', 0, 2, 'MAT1 1ºA');
  setClass('J326', 0, 3, 'LEN1 1ºA');
  setClass('J326', 0, 4, 'EFI1 1ºA');
  setClass('J326', 0, 5, 'LEN1 1ºA');
  setClass('J326', 1, 0, 'REL1 1ºA');
  setClass('J326', 1, 1, 'PRO1 1ºC');
  setClass('J326', 1, 2, 'MAT1 1ºA');
  setClass('J326', 1, 3, 'PRO1 1ºB');
  setClass('J326', 1, 4, 'MAT1 1ºA');
  setClass('J326', 1, 5, 'LEN1 1ºA');
  setClass('J326', 2, 0, 'MAT1 1ºA');
  setClass('J326', 2, 1, 'SOC2 4ºC');
  setClass('J326', 2, 2, 'LEN1 1ºA');
  setClass('J326', 2, 3, 'EFI1 1ºA');
  setClass('J326', 2, 4, 'PRO1 1ºA');
  setClass('J326', 2, 5, 'PLA 2ºA');
  setClass('J326', 3, 0, 'SOC1 1ºA');
  setClass('J326', 3, 1, 'EFI1 1ºA');
  setClass('J326', 3, 2, 'LEN1 1ºA');
  setClass('J326', 3, 3, 'MAT1 1ºA');
  setClass('J326', 3, 4, 'MAT1 1ºA');
  setClass('J326', 3, 5, 'LEN1 1ºA');
  setClass('J326', 4, 0, 'MAT1 1ºA');
  setClass('J326', 4, 1, 'SOC2 4ºC');
  setClass('J326', 4, 2, 'NAT2 4ºC');
  setClass('J326', 4, 3, 'LEN1 1ºA');
  setClass('J326', 4, 4, 'SOC1 1ºA');
  setClass('J326', 4, 5, 'PLA 1ºA');

  setClass('JCABO', 0, 2, 'EFI1 1ºB');
  setClass('JCABO', 0, 3, 'EFI1 2ºA');
  setClass('JCABO', 0, 4, 'EFI1 2ºC');
  setClass('JCABO', 0, 5, 'EFI1 1ºB');
  setClass('JCABO', 1, 0, 'NAT3 5ºB');
  setClass('JCABO', 1, 3, 'NAT1 1ºA');
  setClass('JCABO', 1, 4, 'EFI1 1ºC');
  setClass('JCABO', 1, 5, 'EFI1 2ºA');
  setClass('JCABO', 2, 0, 'EFI1 1ºB');
  setClass('JCABO', 2, 2, 'NAT1 1ºC');
  setClass('JCABO', 2, 3, 'EFI1 1ºC');
  setClass('JCABO', 2, 4, 'NAT1 2ºC');
  setClass('JCABO', 2, 5, 'EFI1 2ºC');
  setClass('JCABO', 3, 0, 'EFI1 1ºB');
  setClass('JCABO', 3, 1, 'EFI1 1ºC');
  setClass('JCABO', 3, 2, 'EFI1 2ºC');
  setClass('JCABO', 3, 3, 'NAT1 2ºC');
  setClass('JCABO', 4, 1, 'NAT1 1ºA');
  setClass('JCABO', 4, 4, 'EFI1 2ºA');
  setClass('JCABO', 4, 5, 'NAT3 5ºB');

  setClass('F854', 0, 0, 'LEN1 1ºB');
  setClass('F854', 0, 1, 'MAT1 1ºB');
  setClass('F854', 0, 2, 'REL2 3ºA');
  setClass('F854', 0, 3, 'SOC1 1ºC');
  setClass('F854', 0, 4, 'REL2 3ºA');
  setClass('F854', 1, 0, 'MAT1 1ºB');
  setClass('F854', 1, 1, 'REL1 1ºB');
  setClass('F854', 1, 3, 'LEN1 1ºB');
  setClass('F854', 1, 4, 'SOC1 1ºB');
  setClass('F854', 2, 0, 'REL2 3ºA');
  setClass('F854', 2, 2, 'MAT1 1ºB');
  setClass('F854', 2, 3, 'LEN1 1ºB');
  setClass('F854', 2, 4, 'REL1 1ºB');
  setClass('F854', 2, 5, 'PLA 4ºB');
  setClass('F854', 3, 0, 'SOC1 1ºC');
  setClass('F854', 3, 1, 'LEN1 1ºB');
  setClass('F854', 3, 2, 'REL3 6ºB');
  setClass('F854', 3, 4, 'MAT1 1ºB');
  setClass('F854', 3, 5, 'LEN1 1ºB');
  setClass('F854', 4, 0, 'REL2 3ºA');
  setClass('F854', 4, 1, 'SOC1 1ºB');
  setClass('F854', 4, 2, 'LEN1 1ºB');
  setClass('F854', 4, 3, 'MAT1 1ºB');
  setClass('F854', 4, 4, 'MAT1 1ºB');
  setClass('F854', 4, 5, 'REL3 6ºB');

  setClass('N656', 0, 0, 'LEN1 1ºC');
  setClass('N656', 0, 1, 'REL1 1ºC');
  setClass('N656', 0, 5, 'MAT1 1ºC');
  setClass('N656', 1, 2, 'REL1 1ºC');
  setClass('N656', 1, 3, 'MAT1 1ºC');
  setClass('N656', 1, 5, 'LEN1 1ºC');
  setClass('N656', 2, 0, 'LEN1 1ºC');
  setClass('N656', 2, 1, 'LEN1 1ºC');
  setClass('N656', 2, 5, 'MAT1 1ºC');
  setClass('N656', 3, 2, 'MAT1 1ºC');
  setClass('N656', 3, 3, 'LEN1 1ºC');
  setClass('N656', 3, 5, 'MAT1 1ºC');
  setClass('N656', 4, 0, 'LEN1 1ºC');
  setClass('N656', 4, 1, 'LEN1 1ºC');
  setClass('N656', 4, 3, 'MAT1 1ºC');
  setClass('N656', 4, 4, 'MAT1 1ºC');
  setClass('N656', 4, 5, 'PLA 1ºC');

  setClass('L681', 0, 0, 'NAT3 5ºC');
  setClass('L681', 0, 1, 'CING 4ºA');
  setClass('L681', 0, 2, 'LEN3 5ºC');
  setClass('L681', 0, 3, 'REL3 5ºC');
  setClass('L681', 0, 4, 'CING 5ºC');
  setClass('L681', 1, 0, 'CING 5ºC');
  setClass('L681', 1, 1, 'VAL3 5ºC');
  setClass('L681', 1, 2, 'LEN3 5ºC');
  setClass('L681', 1, 3, 'LEN3 5ºC');
  setClass('L681', 1, 4, 'SOC3 5ºC');
  setClass('L681', 1, 5, 'CING 1ºB');
  setClass('L681', 2, 0, 'LEN3 5ºC');
  setClass('L681', 2, 1, 'CING 1ºB');
  setClass('L681', 2, 2, 'VAL3 5ºC');
  setClass('L681', 2, 3, 'CING 5ºC');
  setClass('L681', 2, 4, 'LEN3 5ºC');
  setClass('L681', 2, 5, 'CING 4ºA');
  setClass('L681', 3, 0, 'REL3 5ºC');
  setClass('L681', 3, 1, 'CING 4ºA');
  setClass('L681', 3, 2, 'CING 1ºB');
  setClass('L681', 3, 3, 'NAT1 1ºB');
  setClass('L681', 3, 4, 'CING 5ºC');
  setClass('L681', 3, 5, 'CING 4ºA');
  setClass('L681', 4, 0, 'CING 5ºC');
  setClass('L681', 4, 1, 'SOC3 5ºC');
  setClass('L681', 4, 2, 'LEN3 5ºC');
  setClass('L681', 4, 3, 'CING 4ºA');
  setClass('L681', 4, 4, 'NAT3 5ºC');
  setClass('L681', 4, 5, 'CING 1ºB');

  setClass('PED4', 0, 0, 'CING 2ºA');
  setClass('PED4', 0, 1, 'NAT1 2ºA');
  setClass('PED4', 0, 2, 'MAT1 2ºA');
  setClass('PED4', 0, 3, 'CING 3ºC');
  setClass('PED4', 0, 4, 'LEN1 2ºA');
  setClass('PED4', 0, 5, 'CING 3ºB');
  setClass('PED4', 1, 0, 'CING 3ºC');
  setClass('PED4', 1, 1, 'LEN1 2ºA');
  setClass('PED4', 1, 2, 'NAT1 2ºA');
  setClass('PED4', 1, 3, 'MAT1 2ºA');
  setClass('PED4', 1, 4, 'MAT1 2ºA');
  setClass('PED4', 1, 5, 'CING 3ºB');
  setClass('PED4', 2, 0, 'LEN1 2ºA');
  setClass('PED4', 2, 1, 'LEN1 2ºA');
  setClass('PED4', 2, 2, 'MAT1 2ºA');
  setClass('PED4', 2, 3, 'CING 3ºB');
  setClass('PED4', 2, 4, 'CING 2ºA');
  setClass('PED4', 2, 5, 'CING 3ºC');
  setClass('PED4', 3, 0, 'MAT1 2ºA');
  setClass('PED4', 3, 1, 'CING 3ºB');
  setClass('PED4', 3, 2, 'MAT1 2ºA');
  setClass('PED4', 3, 3, 'LEN1 2ºA');
  setClass('PED4', 3, 4, 'CING 2ºA');
  setClass('PED4', 3, 5, 'CING 3ºC');
  setClass('PED4', 4, 0, 'MAT1 2ºA');
  setClass('PED4', 4, 1, 'LEN1 2ºA');
  setClass('PED4', 4, 2, 'LEN1 2ºA');
  setClass('PED4', 4, 3, 'CING 3ºC');
  setClass('PED4', 4, 4, 'CING 3ºB');
  setClass('PED4', 4, 5, 'CING 2ºA');

  setClass('J414', 0, 0, 'EFI1 2ºB');
  setClass('J414', 0, 1, 'MAT1 2ºB');
  setClass('J414', 0, 2, 'LEN1 2ºB');
  setClass('J414', 0, 3, 'LEN1 2ºB');
  setClass('J414', 0, 4, 'SOC1 2ºB');
  setClass('J414', 0, 5, 'REL1 2ºA');
  setClass('J414', 1, 0, 'REL1 2ºA');
  setClass('J414', 1, 1, 'REL1 2ºB');
  setClass('J414', 1, 2, 'LEN1 2ºB');
  setClass('J414', 1, 3, 'MAT1 2ºB');
  setClass('J414', 1, 4, 'PRO1 2ºB');
  setClass('J414', 1, 5, 'PLA 2ºC');
  setClass('J414', 2, 0, 'REL1 2ºB');
  setClass('J414', 2, 1, 'LEN1 2ºB');
  setClass('J414', 2, 2, 'SOC1 2ºB');
  setClass('J414', 2, 3, 'SOC1 2ºA');
  setClass('J414', 2, 4, 'EFI1 2ºB');
  setClass('J414', 2, 5, 'MAT1 2ºB');
  setClass('J414', 3, 0, 'MAT1 2ºB');
  setClass('J414', 3, 1, 'SOC1 2ºA');
  setClass('J414', 3, 2, 'LEN1 2ºB');
  setClass('J414', 3, 3, 'LEN1 2ºB');
  setClass('J414', 3, 4, 'MAT1 2ºB');
  setClass('J414', 3, 5, 'PRO1 2ºA');
  setClass('J414', 4, 0, 'MAT1 2ºB');
  setClass('J414', 4, 1, 'MAT1 2ºB');
  setClass('J414', 4, 2, 'LEN1 2ºB');
  setClass('J414', 4, 3, 'PRO1 2ºC');
  setClass('J414', 4, 4, 'EFI1 2ºB');
  setClass('J414', 4, 5, 'PLA 2ºB');

  setClass('OMOLO', 0, 0, 'PRO2 3ºA');
  setClass('OMOLO', 0, 1, 'LEN2 3ºA');
  setClass('OMOLO', 0, 2, 'CING 3ºA');
  setClass('OMOLO', 0, 3, 'MAT2 3ºA');
  setClass('OMOLO', 0, 4, 'MAT2 3ºA');
  setClass('OMOLO', 0, 5, 'PRO2 3ºC');
  setClass('OMOLO', 1, 0, 'CING 2ºC');
  setClass('OMOLO', 1, 1, 'SOC2 3ºA');
  setClass('OMOLO', 1, 2, 'CING 3ºA');
  setClass('OMOLO', 1, 3, 'MAT2 3ºA');
  setClass('OMOLO', 1, 4, 'MAT2 3ºA');
  setClass('OMOLO', 1, 5, 'LEN2 3ºA');
  setClass('OMOLO', 2, 0, 'PRO2 3ºB');
  setClass('OMOLO', 2, 1, 'MAT2 3ºA');
  setClass('OMOLO', 2, 2, 'CING 2ºC');
  setClass('OMOLO', 2, 3, 'LEN2 3ºA');
  setClass('OMOLO', 2, 4, 'EFI2 3ºA');
  setClass('OMOLO', 2, 5, 'CING 3ºA');
  setClass('OMOLO', 3, 0, 'SOC2 3ºA');
  setClass('OMOLO', 3, 1, 'CING 3ºA');
  setClass('OMOLO', 3, 2, 'MAT2 3ºA');
  setClass('OMOLO', 3, 3, 'LEN2 3ºA');
  setClass('OMOLO', 3, 4, 'EFI2 3ºA');
  setClass('OMOLO', 3, 5, 'CING 2ºC');
  setClass('OMOLO', 4, 0, 'CING 2ºC');
  setClass('OMOLO', 4, 1, 'EFI2 3ºA');
  setClass('OMOLO', 4, 2, 'MAT2 3ºA');
  setClass('OMOLO', 4, 3, 'LEN2 3ºA');
  setClass('OMOLO', 4, 4, 'LEN2 3ºA');
  setClass('OMOLO', 4, 5, 'CING 3ºA');

  setClass('R299', 0, 0, 'SOC2 3ºB');
  setClass('R299', 0, 1, 'NAT2 3ºB');
  setClass('R299', 0, 2, 'NAT2 3ºC');
  setClass('R299', 0, 3, 'LEN2 3ºB');
  setClass('R299', 0, 4, 'MAT2 3ºB');
  setClass('R299', 0, 5, 'PLA 3ºA');
  setClass('R299', 1, 0, 'NAT2 3ºA');
  setClass('R299', 1, 1, 'MAT2 3ºB');
  setClass('R299', 1, 2, 'LEN2 3ºB');
  setClass('R299', 1, 3, 'NAT2 3ºB');
  setClass('R299', 1, 4, 'LEN2 3ºB');
  setClass('R299', 1, 5, 'PRO2 4ºC');
  setClass('R299', 2, 1, 'PRO2 4ºA');
  setClass('R299', 2, 2, 'MAT2 3ºB');
  setClass('R299', 2, 3, 'SOC3 6ºC');
  setClass('R299', 2, 4, 'LEN2 3ºB');
  setClass('R299', 2, 5, 'PLA 3ºB');
  setClass('R299', 3, 0, 'MAT2 3ºB');
  setClass('R299', 3, 1, 'NAT2 3ºC');
  setClass('R299', 3, 2, 'MAT2 3ºB');
  setClass('R299', 3, 3, 'SOC2 3ºB');
  setClass('R299', 3, 4, 'LEN2 3ºB');
  setClass('R299', 3, 5, 'NAT2 3ºA');
  setClass('R299', 4, 0, 'MAT2 3ºB');
  setClass('R299', 4, 1, 'MAT2 3ºB');
  setClass('R299', 4, 2, 'PRO2 4ºB');
  setClass('R299', 4, 3, 'LEN2 3ºB');
  setClass('R299', 4, 5, 'SOC3 6ºC');

  setClass('M851', 0, 0, 'LEN2 3ºC');
  setClass('M851', 0, 1, 'MUS 5ºC');
  setClass('M851', 0, 2, 'SOC2 3ºC');
  setClass('M851', 0, 4, 'MAT2 3ºC');
  setClass('M851', 1, 0, 'CING 3ºC');
  setClass('M851', 1, 1, 'LEN2 3ºC');
  setClass('M851', 1, 2, 'MUS 3ºC');
  setClass('M851', 1, 3, 'SOC2 3ºC');
  setClass('M851', 1, 4, 'MAT2 3ºC');
  setClass('M851', 1, 5, 'MAT2 3ºC');
  setClass('M851', 2, 0, 'SOC2 3ºC');
  setClass('M851', 2, 1, 'LEN2 3ºC');
  setClass('M851', 2, 2, 'MUS 3ºA');
  setClass('M851', 2, 3, 'MAT2 3ºC');
  setClass('M851', 2, 4, 'MAT2 3ºC');
  setClass('M851', 2, 5, 'CING 3ºC');
  setClass('M851', 3, 2, 'MUS 5ºA');
  setClass('M851', 3, 3, 'LEN2 3ºC');
  setClass('M851', 3, 4, 'MAT2 3ºC');
  setClass('M851', 3, 5, 'CING 3ºC');
  setClass('M851', 4, 0, 'MAT2 3ºC');
  setClass('M851', 4, 1, 'LEN2 3ºC');
  setClass('M851', 4, 2, 'PLA 3ºC');
  setClass('M851', 4, 3, 'LEN2 3ºC');
  setClass('M851', 4, 4, 'MUS 5ºB');
  setClass('M851', 4, 5, 'MUS 3ºB');

  setClass('1840', 0, 0, 'LEN2 4ºA');
  setClass('1840', 0, 1, 'SOC2 4ºB');
  setClass('1840', 0, 2, 'REL2 4ºA');
  setClass('1840', 0, 3, 'REL2 3ºC');
  setClass('1840', 0, 4, 'NAT2 4ºB');
  setClass('1840', 0, 5, 'MAT2 4ºA');
  setClass('1840', 1, 0, 'LEN2 4ºA');
  setClass('1840', 1, 1, 'MAT2 4ºA');
  setClass('1840', 1, 2, 'REL2 3ºB');
  setClass('1840', 1, 3, 'REL3 5ºA');
  setClass('1840', 1, 4, 'LEN2 4ºA');
  setClass('1840', 1, 5, 'SOC2 4ºA');
  setClass('1840', 2, 0, 'REL2 4ºA');
  setClass('1840', 2, 1, 'REL2 3ºB');
  setClass('1840', 2, 2, 'REL2 3ºC');
  setClass('1840', 2, 3, 'MAT2 4ºA');
  setClass('1840', 2, 4, 'LEN2 4ºA');
  setClass('1840', 2, 5, 'REL3 5ºA');
  setClass('1840', 3, 0, 'REL2 3ºC');
  setClass('1840', 3, 1, 'REL3 5ºA');
  setClass('1840', 3, 2, 'LEN2 4ºA');
  setClass('1840', 3, 3, 'MAT2 4ºA');
  setClass('1840', 3, 4, 'REL2 4ºA');
  setClass('1840', 3, 5, 'NAT2 4ºB');
  setClass('1840', 4, 0, 'MAT2 4ºA');
  setClass('1840', 4, 1, 'SOC2 4ºA');
  setClass('1840', 4, 2, 'REL2 3ºB');
  setClass('1840', 4, 3, 'SOC2 4ºB');
  setClass('1840', 4, 4, 'NAT2 4ºA');
  setClass('1840', 4, 5, 'PLA 4ºA');

  setClass('PVEGO', 0, 0, 'LEN2 4ºB');
  setClass('PVEGO', 0, 1, 'CING 1ºC');
  setClass('PVEGO', 0, 2, 'MAT2 4ºB');
  setClass('PVEGO', 0, 3, 'MAT2 4ºB');
  setClass('PVEGO', 0, 4, 'CING 1ºC');
  setClass('PVEGO', 0, 5, 'CING 2ºB');
  setClass('PVEGO', 1, 0, 'CING 4ºB');
  setClass('PVEGO', 1, 1, 'LEN2 4ºB');
  setClass('PVEGO', 1, 2, 'MAT2 4ºB');
  setClass('PVEGO', 1, 3, 'REL2 4ºB');
  setClass('PVEGO', 1, 4, 'CING 4ºB');
  setClass('PVEGO', 1, 5, 'CING 2ºB');
  setClass('PVEGO', 2, 0, 'LEN2 4ºB');
  setClass('PVEGO', 2, 1, 'MAT2 4ºB');
  setClass('PVEGO', 2, 2, 'MAT2 4ºB');
  setClass('PVEGO', 2, 3, 'CING 4ºB');
  setClass('PVEGO', 2, 4, 'CING 1ºC');
  setClass('PVEGO', 2, 5, 'CING 4ºB');
  setClass('PVEGO', 3, 0, 'MAT2 4ºB');
  setClass('PVEGO', 3, 1, 'NAT1 2ºB');
  setClass('PVEGO', 3, 2, 'CING 4ºB');
  setClass('PVEGO', 3, 3, 'LEN2 4ºB');
  setClass('PVEGO', 3, 4, 'MAT2 4ºB');
  setClass('PVEGO', 3, 5, 'CING 2ºB');
  setClass('PVEGO', 4, 0, 'CING 4ºB');
  setClass('PVEGO', 4, 1, 'LEN2 4ºB');
  setClass('PVEGO', 4, 2, 'CING 1ºC');
  setClass('PVEGO', 4, 3, 'NAT1 2ºB');
  setClass('PVEGO', 4, 4, 'MAT2 4ºB');
  setClass('PVEGO', 4, 5, 'LEN2 4ºB');

  setClass('J784', 0, 0, 'LEN3 5ºA');
  setClass('J784', 0, 1, 'LEN3 5ºA');
  setClass('J784', 0, 2, 'EFI3 5ºA');
  setClass('J784', 0, 3, 'SOC3 5ºA');
  setClass('J784', 0, 4, 'NAT3 5ºA');
  setClass('J784', 0, 5, 'MAT3 5ºA');
  setClass('J784', 1, 0, 'VAL3 5ºA');
  setClass('J784', 1, 1, 'SOC3 5ºA');
  setClass('J784', 1, 2, 'MAT3 5ºA');
  setClass('J784', 1, 3, 'MAT3 5ºA');
  setClass('J784', 1, 4, 'VAL3 5ºA');
  setClass('J784', 1, 5, 'EFI3 5ºB');
  setClass('J784', 2, 0, 'CING 5ºA');
  setClass('J784', 2, 1, 'EFI3 5ºC');
  setClass('J784', 2, 2, 'LEN3 5ºA');
  setClass('J784', 2, 3, 'MAT3 5ºA');
  setClass('J784', 2, 4, 'EFI3 5ºA');
  setClass('J784', 2, 5, 'EFI3 5ºB');
  setClass('J784', 3, 0, 'REL3 5ºA');
  setClass('J784', 3, 1, 'PRO3 5ºC');
  setClass('J784', 3, 2, 'NAT3 5ºA');
  setClass('J784', 3, 3, 'PRO3 5ºB');
  setClass('J784', 3, 4, 'LEN3 5ºA');
  setClass('J784', 3, 5, 'EFI3 5ºC');
  setClass('J784', 4, 0, 'CING 5ºA');
  setClass('J784', 4, 1, 'EFI3 5ºB');
  setClass('J784', 4, 2, 'LEN3 5ºA');
  setClass('J784', 4, 3, 'EFI3 5ºC');
  setClass('J784', 4, 4, 'PRO3 5ºA');
  setClass('J784', 4, 5, 'EFI3 5ºA');

  setClass('BLEOO', 0, 1, 'REL3 5ºB');
  setClass('BLEOO', 0, 2, 'CING 5ºB');
  setClass('BLEOO', 0, 3, 'MAT3 5ºB');
  setClass('BLEOO', 0, 4, 'LEN3 5ºB');
  setClass('BLEOO', 0, 5, 'CING 6ºB');
  setClass('BLEOO', 1, 3, 'MAT3 5ºB');
  setClass('BLEOO', 1, 4, 'LEN3 5ºB');
  setClass('BLEOO', 1, 5, 'CING 6ºB');
  setClass('BLEOO', 2, 0, 'LEN3 5ºB');
  setClass('BLEOO', 2, 1, 'CING 6ºB');
  setClass('BLEOO', 2, 2, 'MAT3 5ºB');
  setClass('BLEOO', 2, 3, 'REL3 5ºB');
  setClass('BLEOO', 2, 4, 'CING 5ºB');
  setClass('BLEOO', 3, 0, 'MAT3 5ºB');
  setClass('BLEOO', 3, 1, 'LEN3 5ºB');
  setClass('BLEOO', 3, 3, 'CING 6ºB');
  setClass('BLEOO', 3, 4, 'LEN3 5ºB');
  setClass('BLEOO', 3, 5, 'CING 5ºB');
  setClass('BLEOO', 4, 0, 'CING 6ºB');
  setClass('BLEOO', 4, 2, 'LEN3 5ºB');
  setClass('BLEOO', 4, 3, 'CING 5ºB');
  setClass('BLEOO', 4, 4, 'MAT3 5ºB');

  setClass('1307', 0, 0, 'MAT3 6ºB');
  setClass('1307', 0, 1, 'LEN3 6ºB');
  setClass('1307', 0, 2, 'MAT3 6ºB');
  setClass('1307', 0, 3, 'MAT 5ºC');
  setClass('1307', 0, 4, 'LEN3 6ºB');
  setClass('1307', 0, 5, 'MAT3 6ºA');
  setClass('1307', 1, 0, 'SOC3 6ºB');
  setClass('1307', 1, 1, 'MAT3 6ºB');
  setClass('1307', 1, 2, 'LEN3 6ºB');
  setClass('1307', 1, 3, 'MAT3 6ºA');
  setClass('1307', 1, 4, 'LEN3 6ºB');
  setClass('1307', 1, 5, 'MAT 5ºC');
  setClass('1307', 2, 0, 'NAT3 6ºB');
  setClass('1307', 2, 1, 'MAT3 6ºA');
  setClass('1307', 2, 2, 'MAT3 6ºA');
  setClass('1307', 2, 3, 'LEN3 6ºB');
  setClass('1307', 2, 4, 'MAT3 6ºB');
  setClass('1307', 2, 5, 'MAT 5ºC');
  setClass('1307', 3, 0, 'MAT3 6ºB');
  setClass('1307', 3, 1, 'NAT3 6ºB');
  setClass('1307', 3, 2, 'MAT 5ºC');
  setClass('1307', 3, 3, 'MAT 5ºC');
  setClass('1307', 3, 4, 'LEN3 6ºB');
  setClass('1307', 3, 5, 'MAT3 6ºA');
  setClass('1307', 4, 0, 'MAT3 6ºA');
  setClass('1307', 4, 1, 'LEN3 6ºB');
  setClass('1307', 4, 2, 'MAT3 6ºB');
  setClass('1307', 4, 3, 'SOC3 6ºB');
  setClass('1307', 4, 4, 'PLA 6ºB');
  setClass('1307', 4, 5, 'MAT 5ºC');

  setClass('AORTO', 0, 0, 'CING 6ºA');
  setClass('AORTO', 0, 1, 'LEN2 4ºC');
  setClass('AORTO', 0, 2, 'MAT2 4ºC');
  setClass('AORTO', 0, 3, 'CING 4ºC');
  setClass('AORTO', 0, 4, 'MAT2 4ºC');
  setClass('AORTO', 0, 5, 'REL2 4ºC');
  setClass('AORTO', 1, 0, 'LEN2 4ºC');
  setClass('AORTO', 1, 1, 'MAT2 4ºC');
  setClass('AORTO', 1, 2, 'CING 5ºA');
  setClass('AORTO', 1, 3, 'REL2 4ºC');
  setClass('AORTO', 1, 4, 'CING 6ºA');
  setClass('AORTO', 1, 5, 'CING 5ºA');
  setClass('AORTO', 2, 0, 'CING 6ºA');
  setClass('AORTO', 2, 1, 'CING 5ºA');
  setClass('AORTO', 2, 2, 'REL2 4ºC');
  setClass('AORTO', 2, 3, 'LEN2 4ºC');
  setClass('AORTO', 2, 4, 'CING 4ºC');
  setClass('AORTO', 2, 5, 'MAT2 4ºC');
  setClass('AORTO', 3, 0, 'MAT2 4ºC');
  setClass('AORTO', 3, 1, 'MAT2 4ºC');
  setClass('AORTO', 3, 2, 'CING 6ºA');
  setClass('AORTO', 3, 3, 'CING 5ºA');
  setClass('AORTO', 3, 4, 'CING 4ºC');
  setClass('AORTO', 3, 5, 'LEN2 4ºC');
  setClass('AORTO', 4, 0, 'LEN2 4ºC');
  setClass('AORTO', 4, 1, 'CING 5ºA');
  setClass('AORTO', 4, 2, 'CING 6ºA');
  setClass('AORTO', 4, 3, 'LEN2 4ºC');
  setClass('AORTO', 4, 4, 'CING 4ºC');
  setClass('AORTO', 4, 5, 'PLA 4ºC');

  setClass('JOS7', 0, 2, 'CING 6ºC');
  setClass('JOS7', 0, 3, 'MAT3 6ºC');
  setClass('JOS7', 0, 4, 'PRO3 6ºC');
  setClass('JOS7', 1, 0, 'CING 6ºC');
  setClass('JOS7', 1, 1, 'MAT3 6ºC');
  setClass('JOS7', 1, 2, 'REL3 6ºC');
  setClass('JOS7', 1, 4, 'PRO3 6ºC');
  setClass('JOS7', 2, 0, 'MAT3 6ºC');
  setClass('JOS7', 2, 1, 'CING 6ºC');
  setClass('JOS7', 2, 2, 'REL3 6ºC');
  setClass('JOS7', 2, 5, 'CING 6ºC');
  setClass('JOS7', 3, 0, 'MAT3 6ºC');
  setClass('JOS7', 3, 1, 'REL3 6ºC');
  setClass('JOS7', 3, 2, 'CING 6ºC');
  setClass('JOS7', 3, 3, 'PLA 6ºC');
  setClass('JOS7', 3, 4, 'MAT3 6ºC');
  setClass('JOS7', 4, 3, 'MAT3 6ºC');

  setClass('MAR1', 0, 0, 'LEN3 6ºC');
  setClass('MAR1', 0, 1, 'LEN3 6ºC');
  setClass('MAR1', 0, 2, 'LEN3 6ºA');
  setClass('MAR1', 0, 3, 'REL3 6ºA');
  setClass('MAR1', 0, 5, 'NAT3 6ºC');
  setClass('MAR1', 1, 0, 'LEN3 6ºA');
  setClass('MAR1', 1, 1, 'LEN3 6ºA');
  setClass('MAR1', 1, 2, 'NAT3 6ºA');
  setClass('MAR1', 1, 3, 'LEN3 6ºC');
  setClass('MAR1', 2, 3, 'LEN3 6ºA');
  setClass('MAR1', 2, 4, 'LEN3 6ºC');
  setClass('MAR1', 3, 0, 'REL3 6ºA');
  setClass('MAR1', 3, 1, 'LEN3 6ºA');
  setClass('MAR1', 3, 3, 'SOC3 6ºA');
  setClass('MAR1', 3, 4, 'LEN3 6ºA');
  setClass('MAR1', 3, 5, 'LEN3 6ºC');
  setClass('MAR1', 4, 0, 'LEN3 6ºC');
  setClass('MAR1', 4, 1, 'LEN3 6ºC');
  setClass('MAR1', 4, 2, 'NAT3 6ºC');
  setClass('MAR1', 4, 3, 'LEN3 6ºA');
  setClass('MAR1', 4, 4, 'NAT3 6ºA');
  setClass('MAR1', 4, 5, 'PLA 6ºA');

  setClass('D558', 0, 0, 'VAL3 5ºB');
  setClass('D558', 0, 1, 'EFI2 3ºC');
  setClass('D558', 0, 2, 'EFI2 3ºB');
  setClass('D558', 0, 3, 'EFI3 6ºB');
  setClass('D558', 0, 4, 'EFI2 4ºA');
  setClass('D558', 0, 5, 'EFI2 4ºB');
  setClass('D558', 1, 0, 'EFI2 3ºB');
  setClass('D558', 1, 1, 'SOC3 5ºB');
  setClass('D558', 1, 2, 'PLA 5ºB');
  setClass('D558', 1, 3, 'EFI3 6ºB');
  setClass('D558', 1, 4, 'EFI2 4ºC');
  setClass('D558', 1, 5, 'EFI3 6ºA');
  setClass('D558', 2, 0, 'EFI2 4ºC');
  setClass('D558', 2, 1, 'VAL3 5ºB');
  setClass('D558', 2, 2, 'EFI3 6ºC');
  setClass('D558', 2, 3, 'EFI2 4ºB');
  setClass('D558', 2, 4, 'EFI3 6ºA');
  setClass('D558', 2, 5, 'EFI3 6ºB');
  setClass('D558', 3, 0, 'EFI2 4ºA');
  setClass('D558', 3, 1, 'EFI2 4ºB');
  setClass('D558', 3, 2, 'EFI2 3ºC');
  setClass('D558', 3, 3, 'EFI2 4ºC');
  setClass('D558', 3, 4, 'EFI3 6ºC');
  setClass('D558', 3, 5, 'EFI2 3ºB');
  setClass('D558', 4, 0, 'SOC3 5ºB');
  setClass('D558', 4, 1, 'EFI3 6ºA');
  setClass('D558', 4, 2, 'EFI2 4ºA');
  setClass('D558', 4, 3, 'PLA 5ºA');
  setClass('D558', 4, 4, 'EFI3 6ºC');
  setClass('D558', 4, 5, 'EFI2 3ºC');

  setClass('P740', 0, 0, 'LEN1 2ºC');
  setClass('P740', 0, 1, 'MUS 2ºB');
  setClass('P740', 0, 2, 'MAT1 2ºC');
  setClass('P740', 0, 3, 'MAT1 2ºC');
  setClass('P740', 0, 4, 'MUS 1ºB');
  setClass('P740', 1, 0, 'MAT1 2ºC');
  setClass('P740', 1, 1, 'LEN1 2ºC');
  setClass('P740', 1, 2, 'LEN1 2ºC');
  setClass('P740', 1, 3, 'LEN1 2ºC');
  setClass('P740', 1, 4, 'LEN1 2ºC');
  setClass('P740', 2, 0, 'LEN1 2ºC');
  setClass('P740', 2, 1, 'REL1 2ºC');
  setClass('P740', 2, 2, 'MUS 4ºA');
  setClass('P740', 2, 3, 'MUS 4ºC');
  setClass('P740', 2, 4, 'MAT1 2ºC');
  setClass('P740', 3, 0, 'REL1 2ºC');
  setClass('P740', 3, 1, 'LEN1 2ºC');
  setClass('P740', 3, 2, 'SOC1 2ºC');
  setClass('P740', 3, 3, 'MUS 2ºC');
  setClass('P740', 3, 4, 'MUS 2ºA');
  setClass('P740', 4, 0, 'MUS 6ºA');
  setClass('P740', 4, 1, 'MAT1 2ºC');
  setClass('P740', 4, 2, 'MUS 4ºB');
  setClass('P740', 4, 3, 'MUS 1ºC');
  setClass('P740', 4, 4, 'SOC1 2ºC');

  if (s[5]) {
    for (let d = 0; d < 5; d++) {
      for (let h = 0; h < 6; h++) {
        if (s[5][d][h].type === STATUS.FREE) {
          s[5][d][h] = { type: STATUS.CLASS, detail: 'Infantil' };
        }
      }
    }
  }

  setClass('CARM', 0, 0, '1º EP A Inglés');
  setClass('CARM', 0, 2, '5B Inglés+aux');
  setClass('CARM', 0, 3, '5B Inglés');
  setClass('CARM', 0, 4, '4 años A Apoyo');
  setClass('CARM', 0, 5, '4 años B Apoyo');
  setClass('CARM', 1, 0, 'Aux Inglés');
  setClass('CARM', 1, 1, '1º EP A Inglés');
  setClass('CARM', 1, 2, '5C Inglés+aux');
  setClass('CARM', 1, 4, '4 años B Apoyo');
  setClass('CARM', 1, 5, '4 años C Apoyo');
  setClass('CARM', 2, 0, '5B Inglés+aux');
  setClass('CARM', 2, 1, '1º EP A Inglés');
  setClass('CARM', 2, 2, '5C Inglés+aux');
  setClass('CARM', 2, 4, 'Apoyo EP');
  setClass('CARM', 2, 5, '4 años C Apoyo');
  setClass('CARM', 4, 0, '5B Inglés+aux');
  setClass('CARM', 4, 2, '1º EP A Inglés');

  if (s[21]) {
    for (let d = 0; d < 5; d++) {
      for (let h = 0; h < 6; h++) {
        const isAvailableInGuardias = GUARDIAS_DATA[d][h].includes('Carmen');
        if (s[21][d][h].type === STATUS.FREE && !isAvailableInGuardias) {
          s[21][d][h] = { type: STATUS.CLASS, detail: 'Infantil 5 años' };
        }
      }
    }
  }

  // RELLENO INTELIGENTE DE HUECOS
  for (let d = 0; d < 5; d++) {
    for (let h = 0; h < 6; h++) {
      Object.entries(TUTORS).forEach(([courseName, tutorCode]) => {
        let isCovered = false;
        TEACHERS_PRIMARIA.forEach((t) => {
          const slot = s[t.id]?.[d]?.[h];
          const shortCourse = courseName.replace(' EP-', '');
          if (
            slot &&
            slot.type === STATUS.CLASS &&
            slot.detail &&
            slot.detail.includes(shortCourse)
          ) {
            isCovered = true;
          }
        });

        if (!isCovered) {
          const tutor = TEACHERS_PRIMARIA.find((t) => t.code === tutorCode);
          if (tutor && s[tutor.id]) {
            if (s[tutor.id][d][h].type === STATUS.FREE) {
              s[tutor.id][d][h] = {
                type: STATUS.CLASS,
                detail: `Docencia ${courseName.replace(' EP-', '')}`,
              };
            }
          }
        }
      });
    }
  }

  return s;
};

// --- Error Boundary Component ---
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error('Error en UI:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-red-50 text-red-700 rounded-lg text-center">
          <h2 className="text-xl font-bold mb-2">¡Ups! Algo salió mal.</h2>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Recargar aplicación
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('substitutions');
  const [schedules, setSchedules] = useState(generatePrimariaSchedule);
  const [substitutionMode, setSubstitutionMode] = useState('single');
  const [subQuery, setSubQuery] = useState({
    date: new Date().toISOString().split('T')[0],
    dayIndex: new Date().getDay() - 1 < 0 ? 0 : new Date().getDay() - 1,
    hourIndex: 0,
    absentTeacherId: '',
  });
  const [confirmedSubs, setConfirmedSubs] = useState([]);
  const [dbMode, setDbMode] = useState('teacher');
  const [dbSelectedId, setDbSelectedId] = useState(TEACHERS_PRIMARIA[0].id);
  const [dbSelectedCourse, setDbSelectedCourse] = useState(COURSES_PRIMARIA[0]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showConfirmations, setShowConfirmations] = useState(false);
  const [mobileDbDay, setMobileDbDay] = useState(0);
  const [showStats, setShowStats] = useState(false);

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    const dateObj = new Date(newDate);
    const day = dateObj.getDay();
    let newDayIndex = day === 0 ? 0 : day - 1;
    if (newDayIndex > 4) newDayIndex = 0;
    setSubQuery((prev) => ({ ...prev, date: newDate, dayIndex: newDayIndex }));
    setMobileDbDay(newDayIndex);
  };

  const createCalendarLink = (substitute, classDetail) => {
    const absentTeacherName =
      TEACHERS_PRIMARIA.find((t) => t.id === parseInt(subQuery.absentTeacherId))
        ?.name || 'Compañero';
    const dateStr = subQuery.date.replace(/-/g, '');
    const hourData = HOURS_DATA[subQuery.hourIndex];
    const startTime = hourData.start.replace(':', '') + '00';
    const endTime = hourData.end.replace(':', '') + '00';

    const title = encodeURIComponent(
      formatEventTitle(
        substitute.shortName,
        classDetail,
        hourData.start,
        hourData.end
      )
    );

    const details = encodeURIComponent(
      `Guardia por ausencia de ${absentTeacherName}.\n📅 Fecha: ${
        subQuery.date
      }\n⏰ Hora: ${hourData.label}${
        classDetail ? `\n📚 Clase: ${classDetail}` : ''
      }`
    );
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dateStr}T${startTime}/${dateStr}T${endTime}&details=${details}&location=CSB`;
  };

  const createWhatsAppLink = (substitute, classDetail) => {
    const absentTeacherName =
      TEACHERS_PRIMARIA.find((t) => t.id === parseInt(subQuery.absentTeacherId))
        ?.name || 'un compañero';
    const hourData = HOURS_DATA[subQuery.hourIndex];
    const text = `Hola ${
      substitute.shortName
    }, por favor cubre la guardia de ${absentTeacherName} hoy ${
      subQuery.date
    } a las ${hourData.start}.${
      classDetail ? ` Clase: ${classDetail}` : ''
    }. ¡Gracias!`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const createSingleEventLink = (prop) => {
    const absentTeacherName =
      TEACHERS_PRIMARIA.find((t) => t.id === parseInt(subQuery.absentTeacherId))
        ?.name || 'Compañero';
    const dateStr = subQuery.date.replace(/-/g, '');
    const hourData = HOURS_DATA[prop.hourIndex];
    const startTime = hourData.start.replace(':', '') + '00';
    const endTime = hourData.end.replace(':', '') + '00';
    const substituteName = prop.substitute
      ? prop.substitute.shortName
      : 'SIN CUBRIR';

    const title = encodeURIComponent(
      formatEventTitle(
        substituteName,
        prop.className,
        hourData.start,
        hourData.end
      )
    );

    const details = encodeURIComponent(
      `Guardia por ausencia de ${absentTeacherName}.\n📅 Fecha: ${subQuery.date}\n⏰ Hora: ${hourData.label}\n📚 Clase: ${prop.className}`
    );

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dateStr}T${startTime}/${dateStr}T${endTime}&details=${details}&location=CSB`;
  };

  const confirmSubstitution = (
    substitute,
    specificHourIndex = null,
    classDetail = ''
  ) => {
    const absentTeacher = TEACHERS_PRIMARIA.find(
      (t) => t.id === parseInt(subQuery.absentTeacherId)
    );
    const hIndex =
      specificHourIndex !== null ? specificHourIndex : subQuery.hourIndex;

    const isTeacherBusy = confirmedSubs.some(
      (s) =>
        s.date === subQuery.date &&
        s.hourIndex === hIndex &&
        s.substituteName === substitute.name
    );

    if (isTeacherBusy) {
      alert(
        `¡Atención! ${substitute.shortName} ya está asignado/a para cubrir una guardia a esa hora.`
      );
      return;
    }

    const isGuardiaCovered = confirmedSubs.some(
      (s) =>
        s.date === subQuery.date &&
        s.hourIndex === hIndex &&
        s.absentName === absentTeacher.name
    );
    if (isGuardiaCovered) {
      alert('Esta guardia ya tiene un sustituto asignado.');
      return;
    }

    setConfirmedSubs([
      ...confirmedSubs,
      {
        id: Date.now(),
        absentName: absentTeacher.name,
        substituteName: substitute.name,
        subShort: substitute.shortName,
        date: subQuery.date,
        hourLabel: HOURS_DATA[hIndex].label,
        hourIndex: hIndex,
        classDetail: classDetail,
        substituteObj: substitute,
      },
    ]);
  };

  const removeConfirmedSub = (id) => {
    setConfirmedSubs(confirmedSubs.filter((s) => s.id !== id));
  };

  const toggleScheduleCell = (dayIdx, hourIdx) => {
    if (dbMode !== 'teacher') return;
    setSchedules((prev) => {
      const newSchedules = { ...prev };
      if (!newSchedules[dbSelectedId]) {
        newSchedules[dbSelectedId] = Array(5)
          .fill(null)
          .map(() =>
            Array(6).fill({ type: STATUS.FREE, detail: 'Disponible' })
          );
      }
      const teacherSchedule = [...newSchedules[dbSelectedId]];
      const currentSlot = teacherSchedule[dayIdx][hourIdx];
      let nextSlot = { type: STATUS.FREE, detail: 'Disponible' };
      if (currentSlot.type === STATUS.FREE)
        nextSlot = { type: STATUS.CLASS, detail: 'Manual' };
      else if (currentSlot.type === STATUS.CLASS)
        nextSlot = { type: STATUS.UNAVAILABLE, detail: '-' };
      else if (currentSlot.type === STATUS.UNAVAILABLE)
        nextSlot = { type: STATUS.FREE, detail: 'Disponible' };
      teacherSchedule[dayIdx][hourIdx] = nextSlot;
      newSchedules[dbSelectedId] = teacherSchedule;
      return newSchedules;
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const substitutionCounts = useMemo(() => {
    const stats = {};
    confirmedSubs.forEach((sub) => {
      stats[sub.substituteName] = (stats[sub.substituteName] || 0) + 1;
    });
    return stats;
  }, [confirmedSubs]);

  const substitutes = useMemo(() => {
    if (!subQuery.absentTeacherId) return [];
    return TEACHERS_PRIMARIA.filter(
      (t) => t.id !== parseInt(subQuery.absentTeacherId)
    )
      .map((teacher) => {
        const isAlreadyAssigned = confirmedSubs.some(
          (s) =>
            s.date === subQuery.date &&
            s.hourIndex === subQuery.hourIndex &&
            s.substituteName === teacher.name
        );
        let slot = schedules[teacher.id]?.[subQuery.dayIndex]?.[
          subQuery.hourIndex
        ] || { type: STATUS.UNAVAILABLE };
        if (isAlreadyAssigned) {
          slot = { type: STATUS.ASSIGNED, detail: 'Cubriendo guardia' };
        }
        return { teacher, slot };
      })
      .filter(
        (item) =>
          item.slot.type === STATUS.FREE || item.slot.type === STATUS.ASSIGNED
      )
      .sort((a, b) => {
        if (a.slot.type === STATUS.ASSIGNED && b.slot.type !== STATUS.ASSIGNED)
          return 1;
        if (a.slot.type !== STATUS.ASSIGNED && b.slot.type === STATUS.ASSIGNED)
          return -1;
        if (!a.teacher.isLastResort && b.teacher.isLastResort) return -1;
        if (a.teacher.isLastResort && !b.teacher.isLastResort) return 1;
        return a.teacher.name.localeCompare(b.teacher.name);
      });
  }, [subQuery, schedules, confirmedSubs]);

  const fullDayProposal = useMemo(() => {
    if (!subQuery.absentTeacherId || substitutionMode !== 'full') return [];
    const absentId = parseInt(subQuery.absentTeacherId);
    const daySchedule = schedules[absentId]?.[subQuery.dayIndex];
    if (!daySchedule) return [];

    return daySchedule
      .map((slot, idx) => {
        if (slot.type !== STATUS.CLASS) return null;
        const availableTeachers = TEACHERS_PRIMARIA.filter(
          (t) => t.id !== absentId
        )
          .map((teacher) => {
            const isAlreadyAssigned = confirmedSubs.some(
              (s) =>
                s.date === subQuery.date &&
                s.hourIndex === idx &&
                s.substituteName === teacher.name
            );
            let teacherSlot = schedules[teacher.id]?.[subQuery.dayIndex]?.[
              idx
            ] || { type: STATUS.UNAVAILABLE };
            if (isAlreadyAssigned) {
              teacherSlot = { type: STATUS.ASSIGNED, detail: 'Ya asignado' };
            }
            return { teacher, slot: teacherSlot };
          })
          .filter((item) => item.slot.type === STATUS.FREE);

        availableTeachers.sort((a, b) => {
          if (!a.teacher.isLastResort && b.teacher.isLastResort) return -1;
          if (a.teacher.isLastResort && !b.teacher.isLastResort) return 1;
          return a.teacher.name.localeCompare(b.teacher.name);
        });

        return {
          hourLabel: HOURS_DATA[idx].label,
          hourIndex: idx,
          className: slot.detail,
          substitute:
            availableTeachers.length > 0 ? availableTeachers[0].teacher : null,
        };
      })
      .filter(Boolean);
  }, [subQuery, schedules, substitutionMode, confirmedSubs]);

  const getDbScheduleCell = (dayIdx, hourIdx) => {
    if (dbMode === 'teacher') {
      return (
        schedules[dbSelectedId]?.[dayIdx]?.[hourIdx] || {
          type: STATUS.UNAVAILABLE,
          detail: '',
        }
      );
    } else {
      let searchTerm = dbSelectedCourse.replace(' EP-', '');
      for (const t of TEACHERS_PRIMARIA) {
        const slot = schedules[t.id]?.[dayIdx]?.[hourIdx];
        if (
          slot &&
          slot.type === STATUS.CLASS &&
          slot.detail &&
          slot.detail.includes(searchTerm)
        ) {
          return {
            type: STATUS.CLASS,
            detail: `${slot.detail} (${t.shortName})`,
          };
        }
      }
      return { type: STATUS.UNAVAILABLE, detail: '' };
    }
  };

  const absentTeacherInfo = useMemo(() => {
    if (!subQuery.absentTeacherId) return null;
    const teacher = TEACHERS_PRIMARIA.find(
      (t) => t.id === parseInt(subQuery.absentTeacherId)
    );
    const slot =
      schedules[teacher.id]?.[subQuery.dayIndex]?.[subQuery.hourIndex];
    return { teacher, slot };
  }, [subQuery, schedules]);

  const getTeacherStats = () => {
    return Object.entries(substitutionCounts).sort((a, b) => b[1] - a[1]);
  };

  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen bg-[#F0F7FF] font-sans text-gray-800 pb-20 sm:pb-0 print:bg-white">
        <style>{`
        @media print {
            body * { visibility: hidden; }
            #print-area, #print-area * { visibility: visible; }
            #print-area { position: absolute; left: 0; top: 0; width: 100%; }
            .no-print { display: none !important; }
            .print-only { display: block !important; }
        }
        .print-only { display: none; }
       `}</style>

        {/* HEADER */}
        <header className="bg-white border-b border-blue-200 sticky top-0 z-40 px-4 py-3 shadow-sm print:hidden">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute -inset-1 bg-amber-200 rounded-full blur opacity-25"></div>
                <img
                  src="https://i.ibb.co/Vp0WkbV5/cropped-Colegio-1.png"
                  alt="Logo Colegio"
                  className="w-12 h-12 object-contain relative z-10"
                />
              </div>
              <div>
                <h1
                  className={`text-xl font-bold text-blue-900 leading-tight flex items-center gap-2`}
                >
                  PiliBot3.0
                  <School className="w-4 h-4 text-orange-500 hidden sm:block" />
                </h1>
                <p
                  className={`text-[11px] font-bold uppercase tracking-widest text-blue-600`}
                >
                  Colegio San Buenaventura
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <nav className="hidden sm:flex bg-blue-50/80 p-1 rounded-lg border border-blue-100">
                <button
                  onClick={() => setActiveTab('substitutions')}
                  className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'substitutions'
                      ? 'bg-white text-blue-800 shadow-sm border border-blue-100'
                      : 'text-blue-400 hover:text-blue-600'
                  }`}
                >
                  <Briefcase className="w-4 h-4" /> Gestión
                </button>
                <button
                  onClick={() => setActiveTab('database')}
                  className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'database'
                      ? 'bg-white text-blue-800 shadow-sm border border-blue-100'
                      : 'text-blue-400 hover:text-blue-600'
                  }`}
                >
                  <BookOpen className="w-4 h-4" /> Cuadrante
                </button>
                <button
                  onClick={() => setActiveTab('guardias')}
                  className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
                    activeTab === 'guardias'
                      ? 'bg-white text-blue-800 shadow-sm border border-blue-100'
                      : 'text-blue-400 hover:text-blue-600'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4" /> Guardias
                </button>
              </nav>
              <button
                onClick={() => setShowStats(!showStats)}
                className="p-2 bg-amber-100 text-amber-600 rounded-full hover:bg-amber-200 transition-colors"
                title="Ranking de Guardias"
              >
                <Trophy className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* MODAL RANKING */}
        {showStats && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 print:hidden"
            onClick={() => setShowStats(false)}
          >
            <div
              className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-amber-500" /> Ranking de
                  Solidaridad
                </h3>
                <button
                  onClick={() => setShowStats(false)}
                  className="p-1 hover:bg-slate-100 rounded-full"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <div className="space-y-3">
                {getTeacherStats().length === 0 ? (
                  <p className="text-center text-slate-400 py-4">
                    Aún no hay datos de sustituciones.
                  </p>
                ) : (
                  getTeacherStats().map(([name, count], idx) => (
                    <div key={name} className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          idx === 0
                            ? 'bg-amber-100 text-amber-600'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-bold text-slate-700">
                            {name}
                          </span>
                          <span className="text-slate-500">
                            {count} guardias
                          </span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{
                              width: `${
                                (count / getTeacherStats()[0][1]) * 100
                              }%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 print:p-0">
          {/* PESTAÑA SUSTITUCIONES */}
          {activeTab === 'substitutions' && (
            <div className="grid lg:grid-cols-12 gap-6 print:hidden">
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-blue-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-amber-50 rounded-bl-full -z-0"></div>
                  <div className="space-y-4 relative z-10">
                    {/* MODE TOGGLE */}
                    <div className="bg-blue-50/50 p-1 rounded-xl flex mb-4 border border-blue-100">
                      <button
                        onClick={() => setSubstitutionMode('single')}
                        className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex justify-center items-center gap-2 ${
                          substitutionMode === 'single'
                            ? 'bg-white text-blue-700 shadow-sm border border-blue-100'
                            : 'text-blue-400'
                        }`}
                      >
                        <Clock className="w-4 h-4" /> Por Horas
                      </button>
                      <button
                        onClick={() => setSubstitutionMode('full')}
                        className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex justify-center items-center gap-2 ${
                          substitutionMode === 'full'
                            ? 'bg-white text-blue-700 shadow-sm border border-blue-100'
                            : 'text-blue-400'
                        }`}
                      >
                        <CalendarDays className="w-4 h-4" /> Día Completo
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-blue-400 uppercase tracking-wider mb-1.5 ml-1">
                        Profesor Ausente
                      </label>
                      <div className="relative">
                        <UserX className="absolute left-3 top-3.5 w-5 h-5 text-blue-300" />
                        <select
                          className="w-full h-12 pl-10 pr-3 bg-blue-50/30 border border-blue-200 rounded-xl text-base text-slate-700 focus:ring-2 focus:ring-blue-200 outline-none appearance-none font-medium"
                          value={subQuery.absentTeacherId}
                          onChange={(e) =>
                            setSubQuery({
                              ...subQuery,
                              absentTeacherId: e.target.value,
                            })
                          }
                        >
                          <option value="">Seleccionar profesor...</option>
                          {TEACHERS_PRIMARIA.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-blue-400 uppercase mb-1.5 ml-1">
                          Fecha
                        </label>
                        <input
                          type="date"
                          className="w-full h-12 px-3 bg-blue-50/30 border border-blue-200 rounded-xl text-sm outline-none font-medium text-slate-700"
                          value={subQuery.date}
                          onChange={handleDateChange}
                        />
                      </div>
                      {substitutionMode === 'single' && (
                        <div>
                          <label className="block text-xs font-bold text-blue-400 uppercase mb-1.5 ml-1">
                            Hora
                          </label>
                          <select
                            className="w-full h-12 px-3 bg-blue-50/30 border border-blue-200 rounded-xl text-sm outline-none font-medium text-slate-700"
                            value={subQuery.hourIndex}
                            onChange={(e) =>
                              setSubQuery({
                                ...subQuery,
                                hourIndex: parseInt(e.target.value),
                              })
                            }
                          >
                            {HOURS_DATA.map((h, i) => (
                              <option key={i} value={i}>
                                {h.start}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                {/* SINGLE MODE VIEW */}
                {substitutionMode === 'single' && (
                  <>
                    <div className="flex justify-between items-end px-1">
                      <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Search className="w-5 h-5 text-orange-500" />{' '}
                        Resultados Disponibles
                      </h2>
                      {absentTeacherInfo && absentTeacherInfo.slot && (
                        <span
                          className={`text-xs px-3 py-1.5 rounded-lg font-bold border flex items-center gap-1.5 ${
                            absentTeacherInfo.slot.type === STATUS.CLASS
                              ? 'bg-red-50 text-red-700 border-red-100'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {absentTeacherInfo.slot.type === STATUS.CLASS ? (
                            <>
                              <BookOpen className="w-3 h-3" />{' '}
                              {String(absentTeacherInfo.slot.detail)}
                            </>
                          ) : (
                            'Sin clase asignada'
                          )}
                        </span>
                      )}
                    </div>
                    {!subQuery.absentTeacherId ? (
                      <div className="text-center py-16 text-blue-300 bg-white rounded-2xl border border-blue-100 border-dashed">
                        <Pencil className="w-16 h-16 mx-auto mb-3 opacity-20 rotate-12" />
                        <p className="font-medium">
                          Selecciona un profesor para comenzar
                        </p>
                      </div>
                    ) : substitutes.length === 0 ? (
                      <div className="text-center py-16 bg-red-50/50 rounded-2xl border border-red-100 border-dashed">
                        <UserX className="w-16 h-16 mx-auto mb-3 text-red-200" />
                        <p className="font-bold text-red-800">
                          No hay compañeros disponibles
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {substitutes.map((item, idx) => (
                          <div
                            key={idx}
                            className={`bg-white p-4 rounded-2xl shadow-sm border flex items-center justify-between transition-all hover:shadow-md ${
                              item.slot.type === STATUS.ASSIGNED
                                ? 'opacity-60 bg-slate-50 border-slate-200'
                                : item.teacher.isLastResort
                                ? 'border-orange-100 bg-orange-50/30'
                                : 'border-blue-100 hover:border-blue-200'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg text-white shadow-sm ${
                                  item.slot.type === STATUS.ASSIGNED
                                    ? 'bg-slate-400'
                                    : !item.teacher.isLastResort
                                    ? 'bg-blue-600'
                                    : 'bg-orange-400'
                                }`}
                              >
                                {item.teacher.shortName.charAt(0)}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h3 className="font-bold text-slate-800 text-base">
                                    {item.teacher.name}
                                  </h3>
                                  {!item.teacher.isLastResort &&
                                    item.slot.type !== STATUS.ASSIGNED && (
                                      <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold border border-emerald-200">
                                        Recomendado
                                      </span>
                                    )}
                                  {item.slot.type === STATUS.ASSIGNED && (
                                    <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold border border-slate-300">
                                      Ya Asignado
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-slate-500 mt-0.5 flex gap-2 items-center">
                                  <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-medium">
                                    {item.teacher.dept}
                                  </span>
                                  <span className="bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded border border-amber-100 flex items-center gap-1 font-bold">
                                    <Trophy className="w-3 h-3" />{' '}
                                    {substitutionCounts[item.teacher.name] || 0}
                                  </span>
                                  <span
                                    className={
                                      item.slot.detail.includes('Liberado')
                                        ? 'text-blue-500 font-bold'
                                        : ''
                                    }
                                  >
                                    {item.slot.detail !== 'Disponible'
                                      ? `• ${String(item.slot.detail)}`
                                      : ''}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              {item.slot.type !== STATUS.ASSIGNED && (
                                <button
                                  onClick={() =>
                                    confirmSubstitution(
                                      item.teacher,
                                      null,
                                      absentTeacherInfo.slot
                                        ? String(absentTeacherInfo.slot.detail)
                                        : ''
                                    )
                                  }
                                  className="bg-blue-600 text-white px-5 h-10 rounded-xl text-sm font-bold shadow-sm shadow-blue-200 hover:bg-blue-700 transition-colors flex items-center gap-2"
                                >
                                  <PlusCircle className="w-4 h-4" /> Asignar
                                </button>
                              )}
                              {item.slot.type === STATUS.ASSIGNED && (
                                <button
                                  disabled
                                  className="bg-slate-100 text-slate-400 px-5 h-10 rounded-xl text-sm font-bold border border-slate-200 cursor-not-allowed"
                                >
                                  Asignado
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* FULL DAY MODE VIEW */}
                {substitutionMode === 'full' && (
                  <>
                    <div className="flex justify-between items-end px-1">
                      <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Backpack className="w-5 h-5 text-orange-500" />{' '}
                        Propuesta Día Completo
                      </h2>
                    </div>
                    {!subQuery.absentTeacherId ? (
                      <div className="text-center py-16 text-blue-300 bg-white rounded-2xl border border-blue-100 border-dashed">
                        <CalendarDays className="w-16 h-16 mx-auto mb-3 opacity-20" />
                        <p className="font-medium">
                          Selecciona un profesor para ver su agenda
                        </p>
                      </div>
                    ) : fullDayProposal.length === 0 ? (
                      <div className="text-center py-16 bg-white rounded-2xl border border-emerald-100 border-dashed">
                        <CheckCircle className="w-16 h-16 mx-auto mb-3 text-emerald-200" />
                        <p className="font-bold text-emerald-800">
                          ¡Todo en orden! Sin clases que sustituir hoy
                        </p>
                      </div>
                    ) : (
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                        <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                            Plan de Sustitución
                          </span>
                          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                            {subQuery.date}
                          </span>
                        </div>
                        {fullDayProposal.map((prop, idx) => (
                          <div
                            key={idx}
                            className="p-4 border-b border-slate-100 last:border-0 flex items-center justify-between hover:bg-slate-50 group"
                          >
                            <div className="flex items-center gap-4">
                              <div className="min-w-[80px] text-center">
                                <span className="block text-xs font-bold text-blue-400 uppercase tracking-wider">
                                  {prop.hourLabel.split(' - ')[0]}
                                </span>
                                <span className="text-xs font-bold text-slate-400">
                                  {prop.hourLabel.split(' - ')[1]}
                                </span>
                              </div>
                              <div className="h-8 w-px bg-slate-200"></div>
                              <div>
                                <div className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                  <BookOpen className="w-3.5 h-3.5 text-orange-400" />{' '}
                                  {String(prop.className)}
                                </div>
                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                  Clase a cubrir
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-300 transition-colors" />
                              {prop.substitute ? (
                                <div
                                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${
                                    prop.substitute.isLastResort
                                      ? 'bg-orange-50 border-orange-100'
                                      : 'bg-emerald-50 border-emerald-100'
                                  }`}
                                >
                                  <div
                                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                                      prop.substitute.isLastResort
                                        ? 'bg-orange-400'
                                        : 'bg-emerald-500'
                                    }`}
                                  >
                                    {prop.substitute.shortName.charAt(0)}
                                  </div>
                                  <span
                                    className={`text-sm font-bold ${
                                      prop.substitute.isLastResort
                                        ? 'text-orange-700'
                                        : 'text-emerald-700'
                                    }`}
                                  >
                                    {prop.substitute.name}
                                  </span>
                                  <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100 flex items-center gap-0.5">
                                    <Trophy className="w-2.5 h-2.5" />{' '}
                                    {substitutionCounts[prop.substitute.name] ||
                                      0}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded border border-red-100">
                                  Nadie disponible
                                </span>
                              )}
                              {prop.substitute && (
                                <>
                                  <a
                                    href={createSingleEventLink(prop)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-2 bg-white text-blue-600 rounded-lg border border-slate-200 hover:border-blue-300 hover:text-blue-700 shadow-sm transition-all"
                                  >
                                    <CalendarIcon className="w-4 h-4" />
                                  </a>
                                  <button
                                    onClick={() =>
                                      confirmSubstitution(
                                        prop.substitute,
                                        prop.hourIndex,
                                        String(prop.className)
                                      )
                                    }
                                    className="p-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-all"
                                    title="Confirmar y Asignar"
                                  >
                                    <PlusCircle className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* RESUMEN DE SUSTITUCIONES CONFIRMADAS */}
                {/* Este bloque será el único visible al imprimir gracias a los estilos CSS */}
                <div id="print-area">
                  {confirmedSubs.filter((s) => s.date === subQuery.date)
                    .length > 0 && (
                    <div className="mt-8 bg-white p-5 rounded-2xl shadow-sm border border-blue-200 print:shadow-none print:border-none print:mt-0">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
                          <ClipboardList className="w-5 h-5 text-blue-600" />
                          Resumen de Sustituciones ({subQuery.date})
                        </h3>
                        <button
                          onClick={handlePrint}
                          className="flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-all no-print"
                        >
                          <Printer className="w-4 h-4" /> Imprimir Parte
                        </button>
                      </div>

                      {/* SOLO VISIBLE AL IMPRIMIR - CABECERA */}
                      <div className="print-only mb-6 border-b-2 border-slate-800 pb-4">
                        <div className="flex items-center gap-4">
                          <img
                            src="https://i.ibb.co/Vp0WkbV5/cropped-Colegio-1.png"
                            alt="Logo"
                            className="w-16 h-16 object-contain"
                          />
                          <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                              Parte de Sustituciones
                            </h1>
                            <p className="text-sm text-slate-600">
                              Colegio San Buenaventura • {subQuery.date}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {confirmedSubs
                          .filter((s) => s.date === subQuery.date)
                          .sort((a, b) => a.hourIndex - b.hourIndex)
                          .map((sub) => (
                            <div
                              key={sub.id}
                              className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-100 transition-all print:bg-white print:border-slate-300 print:mb-2"
                            >
                              <div className="flex items-center gap-4 w-full">
                                <div className="bg-white px-2 py-1 rounded border border-slate-200 text-xs font-bold text-slate-500 min-w-[80px] text-center print:border-slate-400 print:text-slate-800">
                                  {sub.hourLabel}
                                </div>
                                <div className="flex-1 flex justify-between items-center">
                                  <div className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                    {sub.absentName}
                                    <span className="text-slate-400 font-normal mx-2">
                                      →
                                    </span>
                                    <span className="text-blue-600 print:text-black">
                                      {sub.substituteName}
                                    </span>
                                  </div>
                                  {/* Espacio para firma al imprimir */}
                                  <div className="print-only w-40 border-b border-slate-400 h-6"></div>
                                </div>
                              </div>
                              {/* BOTONES DE ACCIÓN PARA CADA SUSTITUCIÓN CONFIRMADA */}
                              <div className="flex items-center gap-2 no-print">
                                <a
                                  href={createWhatsAppLink(
                                    sub.substituteObj,
                                    sub.classDetail
                                  )}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 border border-emerald-200 transition-colors"
                                  title="Avisar por WhatsApp"
                                >
                                  <MessageCircle className="w-4 h-4" />
                                </a>
                                <a
                                  href={createCalendarLink(
                                    sub.substituteObj,
                                    sub.classDetail
                                  )}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 border border-blue-200 transition-colors"
                                  title="Crear Evento"
                                >
                                  <CalendarIcon className="w-4 h-4" />
                                </a>
                                <button
                                  onClick={() => removeConfirmedSub(sub.id)}
                                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                  title="Borrar"
                                >
                                  <Trash className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>

                      {/* SOLO VISIBLE AL IMPRIMIR - PIE DE PÁGINA */}
                      <div className="print-only mt-12 pt-4 border-t border-slate-300 text-center text-xs text-slate-500">
                        Documento generado automáticamente por el Gestor de
                        Sustituciones CSB.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PESTAÑA DATABASE (CUADRANTE) */}
          {activeTab === 'database' && (
            <div className="space-y-4 print:hidden">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-4">
                <div className="flex bg-slate-100 p-1 rounded-xl w-full border border-slate-200">
                  <button
                    onClick={() => setDbMode('teacher')}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      dbMode === 'teacher'
                        ? 'bg-white text-blue-800 shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    <Users className="w-4 h-4" /> Profesores
                  </button>
                  <button
                    onClick={() => setDbMode('course')}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                      dbMode === 'course'
                        ? 'bg-white text-blue-800 shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" /> Cursos
                  </button>
                </div>
                <div className="flex gap-2">
                  <select
                    className="flex-1 p-3 bg-blue-50/30 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100"
                    value={
                      dbMode === 'teacher' ? dbSelectedId : dbSelectedCourse
                    }
                    onChange={(e) =>
                      dbMode === 'teacher'
                        ? setDbSelectedId(parseInt(e.target.value))
                        : setDbSelectedCourse(e.target.value)
                    }
                  >
                    {dbMode === 'teacher'
                      ? TEACHERS_PRIMARIA.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name}
                          </option>
                        ))
                      : COURSES_PRIMARIA.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                  </select>
                  {dbMode === 'teacher' && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                      <span className="font-bold text-blue-600">Tip:</span> Haz
                      clic en una casilla para editar su disponibilidad
                      manualmente.
                    </div>
                  )}
                </div>
                {/* MOBILE DAY SELECTOR */}
                <div className="flex justify-between sm:hidden bg-slate-50 p-1 rounded-xl">
                  {DAYS_SHORT.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => setMobileDbDay(i)}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                        mobileDbDay === i
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-400'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* VISTA MÓVIL */}
              <div className="sm:hidden space-y-3 pb-20">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider px-2 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" /> Horario{' '}
                  {DAYS[mobileDbDay]}
                </h3>
                {HOURS_DATA.map((time, hIdx) => {
                  const slot = getDbScheduleCell(mobileDbDay, hIdx);
                  return (
                    <div
                      key={hIdx}
                      onClick={() => toggleScheduleCell(mobileDbDay, hIdx)}
                      className={`bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between ${
                        slot.type === STATUS.CLASS
                          ? 'border-red-100 bg-red-50/10'
                          : slot.type === STATUS.FREE
                          ? 'border-emerald-100 bg-emerald-50/10'
                          : 'border-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-4 w-full">
                        <div className="flex flex-col items-center justify-center bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 min-w-[70px]">
                          <span className="text-[10px] font-bold text-slate-400">
                            {time.start}
                          </span>
                          <span className="text-[10px] font-bold text-slate-300">
                            {time.end}
                          </span>
                        </div>
                        <div className="flex-1">
                          {slot.type === STATUS.CLASS && (
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-800 text-sm">
                                {slot.detail}
                              </span>
                              <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider mt-0.5">
                                Ocupado
                              </span>
                            </div>
                          )}
                          {slot.type === STATUS.FREE && (
                            <div className="flex flex-col">
                              <span className="font-bold text-emerald-600 text-sm flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" /> Disponible
                              </span>
                            </div>
                          )}
                          {slot.type === STATUS.UNAVAILABLE && (
                            <span className="text-slate-300 font-medium text-sm flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>{' '}
                              No disponible
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* VISTA DESKTOP */}
              <div className="hidden sm:block bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto pb-2">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-xs text-slate-500 uppercase">
                        <th className="px-4 py-3 sticky left-0 bg-slate-50 z-10 border-r border-slate-200">
                          Hora
                        </th>
                        {DAYS.map((d, i) => (
                          <th
                            key={i}
                            className="px-6 py-3 font-bold text-center text-blue-900"
                          >
                            {d}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {HOURS_DATA.map((time, hIdx) => (
                        <tr key={hIdx}>
                          <td className="px-3 py-4 font-bold text-xs text-slate-500 bg-slate-50/80 sticky left-0 border-r border-slate-100">
                            {time.start}
                          </td>
                          {DAYS.map((_, dIdx) => (
                            <td
                              key={dIdx}
                              onClick={() => toggleScheduleCell(dIdx, hIdx)}
                              className={`px-2 py-2 border-r border-slate-50 last:border-0 cursor-pointer hover:bg-slate-50 transition-colors`}
                            >
                              <div
                                className={`w-32 h-14 rounded-lg flex flex-col items-center justify-center p-1 text-center transition-all ${
                                  getDbScheduleCell(dIdx, hIdx).type ===
                                  STATUS.CLASS
                                    ? 'bg-red-50 text-red-700 border border-red-100'
                                    : getDbScheduleCell(dIdx, hIdx).type ===
                                      STATUS.FREE
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                    : 'bg-slate-50 text-slate-300'
                                }`}
                              >
                                {getDbScheduleCell(dIdx, hIdx).type ===
                                  STATUS.CLASS && (
                                  <span className="font-bold text-[10px] truncate w-full">
                                    {getDbScheduleCell(dIdx, hIdx).detail}
                                  </span>
                                )}
                                {getDbScheduleCell(dIdx, hIdx).type ===
                                  STATUS.FREE && (
                                  <span className="font-bold text-[10px] uppercase flex items-center gap-1">
                                    <CheckCircle className="w-3 h-3" /> Libre
                                  </span>
                                )}
                                {getDbScheduleCell(dIdx, hIdx).type ===
                                  STATUS.UNAVAILABLE && (
                                  <span className="text-lg opacity-20">·</span>
                                )}
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PESTAÑA GUARDIAS (NUEVA) */}
          {activeTab === 'guardias' && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-orange-500" /> Horario de
                  Sustituciones (Guardias)
                </h3>
                {/* SELECTOR DÍA MÓVIL */}
                <div className="flex justify-between sm:hidden bg-slate-50 p-1 rounded-xl mb-4">
                  {DAYS_SHORT.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => setMobileDbDay(i)}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                        mobileDbDay === i
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-400'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                {/* VISTA MÓVIL */}
                <div className="sm:hidden space-y-3 pb-20">
                  {HOURS_DATA.map((time, hIdx) => {
                    const guards = GUARDIAS_DATA[mobileDbDay][hIdx];
                    return (
                      <div
                        key={hIdx}
                        className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm"
                      >
                        <div className="flex items-start gap-4">
                          <div className="bg-blue-50 px-3 py-2 rounded-lg border border-blue-100 min-w-[70px] text-center">
                            <span className="block text-[10px] font-bold text-blue-400">
                              {time.start}
                            </span>
                            <span className="block text-[10px] font-bold text-blue-300">
                              {time.end}
                            </span>
                          </div>
                          <div className="flex-1">
                            {guards ? (
                              <div className="flex flex-wrap gap-2">
                                {guards.split(',').map((name, i) => (
                                  <span
                                    key={i}
                                    className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-700 shadow-sm"
                                  >
                                    {name.trim()}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-slate-300 italic text-xs">
                                Sin guardias asignadas
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* VISTA DESKTOP */}
                <div className="hidden sm:block overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-xs text-slate-500 uppercase">
                        <th className="px-4 py-3 w-24">Hora</th>
                        {DAYS.map((d, i) => (
                          <th
                            key={i}
                            className="px-4 py-3 font-bold text-center w-1/5 text-blue-900"
                          >
                            {d}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {HOURS_DATA.map((time, hIdx) => (
                        <tr key={hIdx}>
                          <td className="px-4 py-4 font-bold text-xs text-slate-500 bg-slate-50/50 border-r border-slate-100">
                            {time.start}
                          </td>
                          {DAYS.map((_, dIdx) => (
                            <td
                              key={dIdx}
                              className="px-4 py-4 border-l border-slate-50 align-top"
                            >
                              {GUARDIAS_DATA[dIdx][hIdx] ? (
                                <div className="flex flex-col gap-1.5 items-center">
                                  {GUARDIAS_DATA[dIdx][hIdx]
                                    .split(',')
                                    .map((name, i) => (
                                      <span
                                        key={i}
                                        className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-bold border border-blue-100 block text-center w-full shadow-sm"
                                      >
                                        {name.trim()}
                                      </span>
                                    ))}
                                </div>
                              ) : (
                                <span className="text-slate-200 text-center block">
                                  -
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* MOBILE NAV */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around py-2 pb-safe z-40 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)] no-print">
          <button
            onClick={() => setActiveTab('substitutions')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all ${
              activeTab === 'substitutions'
                ? 'text-blue-600 bg-blue-50'
                : 'text-slate-400'
            }`}
          >
            <Briefcase className="w-6 h-6" />
            <span className="text-[10px] font-bold mt-1">Gestión</span>
          </button>
          <button
            onClick={() => setActiveTab('database')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all ${
              activeTab === 'database'
                ? 'text-blue-600 bg-blue-50'
                : 'text-slate-400'
            }`}
          >
            <BookOpen className="w-6 h-6" />
            <span className="text-[10px] font-bold mt-1">Cuadrante</span>
          </button>
          <button
            onClick={() => setActiveTab('guardias')}
            className={`flex flex-col items-center p-2 rounded-xl transition-all ${
              activeTab === 'guardias'
                ? 'text-blue-600 bg-blue-50'
                : 'text-slate-400'
            }`}
          >
            <ShieldAlert className="w-6 h-6" />
            <span className="text-[10px] font-bold mt-1">Guardias</span>
          </button>
        </div>
      </div>
    </ErrorBoundary>
  );
}
