export function Icon({ name }) {
  const paths = {
    dashboard: 'M3 13h8V3H3v10Zm10 8h8V3h-8v18ZM3 21h8v-6H3v6Z',
    people: 'M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3ZM8 12c1.4 0 2.5-1.1 2.5-2.5S9.4 7 8 7 5.5 8.1 5.5 9.5 6.6 12 8 12Zm8 2c-2.7 0-5 1.2-5 2.7V19h10v-2.3c0-1.5-2.3-2.7-5-2.7ZM8 14c-2.2 0-4 1-4 2.2V19h5v-2.3c0-.9.5-1.7 1.3-2.3A7.7 7.7 0 0 0 8 14Z',
    clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 11h5v-2h-4V6h-2v7Z',
    leave: 'M7 2h2v2h6V2h2v2h3v18H4V4h3V2Zm13 8H6v10h14V10Z',
    star: 'm12 2 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1L6.1 20l1.2-6.5L2.5 8.9 9.1 8 12 2Z',
    plus: 'M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z',
    trash: 'M8 7h8l-.7 13H8.7L8 7Zm2-4h4l1 2h4v2H5V5h4l1-2Z',
  }

  return (
    <svg className="tab-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d={paths[name] ?? paths.dashboard} />
    </svg>
  )
}
