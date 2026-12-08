export const headerFields = [
  { name: 'email', label: 'Email address', type: 'email', maxLength: 80, pattern: '[^\\s@]+@[^\\s@]+\\.[^\\s@]+' },
  { name: 'primaryPhone', label: 'Primary phone', type: 'tel', maxLength: 25, pattern: '\\+?[0-9][0-9 .\\-]{4,21}[0-9]' },
  { name: 'secondaryPhone', label: 'Secondary phone', type: 'tel', maxLength: 25, pattern: '\\+?[0-9][0-9 .\\-]{4,21}[0-9]' },
  { name: 'regions', label: 'Regions', type: 'text', maxLength: 40 },
]
