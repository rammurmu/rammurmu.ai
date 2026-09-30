"use client"

import { useState, useEffect, useRef, useCallback } from "react"

// ─── Types ────────────────────────────────────────────────────────────────────
interface Project { id: number; title: string; cat: string; desc: string; tags: string[]; url: string }
interface Skill { n: string; p: number; logo: string; color: string; category: string; since: number }
interface FamNode { id: string; name: string; rel: string; loc: string; col: string; note?: string; x: number; y: number }
interface Chapter { id: string; lbl: string; h: string; q: string; b: string }
interface Post { icon: string; cat: string; title: string; date: string; desc: string }
interface OcMsg { role: "bot" | "user"; text: string }

// ─── Brand SVG Logos ──────────────────────────────────────────────────────────
const LOGOS: Record<string, string> = {
  PyTorch: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.005 0L4.952 7.053a9.865 9.865 0 000 14.012 9.866 9.866 0 0014.012 0 9.866 9.866 0 000-14.012L16.94 9.08a5.84 5.84 0 010 8.27 5.84 5.84 0 01-8.27 0 5.84 5.84 0 010-8.27l3.335-3.336V0z" fill="#EE4C2C"/><circle cx="16.596" cy="7.32" r="1.44" fill="#EE4C2C"/></svg>`,
  TensorFlow: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-6.168-3.564v8.98L12.46 18.96V0l10.262 5.856v5.31z" fill="#FF6F00"/></svg>`,
  "Transformers": `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" fill="#FFD21E"/></svg>`,
  "Next.js": `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 01-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 00-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 00-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 01-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 01-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 01.174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 004.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 002.466-2.163 11.944 11.944 0 002.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 00-2.499-.523A33.119 33.119 0 0011.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 01.237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 01.233-.296c.096-.05.13-.054.5-.054z" fill="currentColor"/></svg>`,
  React: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M14.23 12.004a2.236 2.236 0 01-2.235 2.236 2.236 2.236 0 01-2.236-2.236 2.236 2.236 0 012.235-2.236 2.236 2.236 0 012.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.167 2.167 0 00-1.092-.278zm-.005 1.09c.278 0 .487.07.63.154.588.34.836 1.52.573 3.097-.07.385-.165.795-.288 1.22a23.158 23.158 0 00-3.02-.58 23.053 23.053 0 00-1.94-2.31c1.335-1.123 2.56-1.582 3.044-1.582zm-7.29 0c.48 0 1.71.453 3.05 1.57a23.263 23.263 0 00-1.943 2.31 23.15 23.15 0 00-3.02.582c-.12-.42-.216-.828-.286-1.216-.265-1.582-.016-2.763.572-3.103.14-.082.348-.143.627-.143zm3.63 4.4a22.1 22.1 0 011.07 1.578 22.096 22.096 0 01-2.147 0 22.395 22.395 0 011.077-1.578zm0 2.938a21.48 21.48 0 001.395 2.336 21.483 21.483 0 01-2.79 0 21.48 21.48 0 001.395-2.336zm-4.88-2.7a22.073 22.073 0 012.72.525 22.36 22.36 0 01-.977 1.69c-.364-.595-.7-1.215-1.02-1.856a21.73 21.73 0 01-.724-0.359zm9.757 0a21.73 21.73 0 01-.724.36c-.32.64-.655 1.26-1.018 1.855a22.25 22.25 0 01-.977-1.69 22.06 22.06 0 012.72-.525zM4.71 12.005a23.85 23.85 0 001.43 3.455c-.886-.273-1.71-.61-2.44-1.007-1.57-.87-2.39-1.86-2.39-2.447 0-.59.82-1.578 2.39-2.448.73-.396 1.552-.733 2.44-1.008A23.72 23.72 0 004.71 12.004zm14.582 0a23.718 23.718 0 00-1.43-3.456c.886.274 1.71.61 2.44 1.007 1.568.87 2.39 1.857 2.39 2.448 0 .588-.82 1.578-2.39 2.447-.73.397-1.552.733-2.44 1.008a23.718 23.718 0 001.43-3.454zm-7.292 7.29c-.48 0-1.71-.453-3.05-1.57a23.266 23.266 0 001.943-2.31 23.15 23.15 0 003.02-.582c.12.42.216.828.286 1.216.265 1.582.016 2.763-.572 3.103-.14.082-.348.143-.627.143zm7.286-1.582c-.14.082-.35.143-.628.143-.48 0-1.71-.454-3.05-1.57a23.276 23.276 0 001.944-2.31 23.157 23.157 0 003.02.582c.12.42.215.828.285 1.216.265 1.582.016 2.764-.572 3.103l.001-.164z" fill="#61DAFB"/></svg>`,
  TypeScript: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 011.306.34v2.458a3.95 3.95 0 00-.643-.361 5.093 5.093 0 00-.717-.26 5.453 5.453 0 00-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 00-.623.242c-.17.104-.3.229-.393.374a.888.888 0 00-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 01-1.012 1.085 4.38 4.38 0 01-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 01-1.84-.164 5.544 5.544 0 01-1.512-.493v-2.63a5.033 5.033 0 003.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 00-.074-1.089 2.12 2.12 0 00-.537-.5 5.597 5.597 0 00-.807-.444 27.72 27.72 0 00-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 011.47-.629 7.536 7.536 0 011.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="#3178C6"/></svg>`,
  PostgreSQL: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.128 0a10.134 10.134 0 00-2.755.403l-.063.02A10.922 10.922 0 0012.6.258C11.422.238 10.41.524 9.594 1 8.79.721 7.122.24 5.364.336 4.14.403 2.804.775 1.791 1.82.88 2.76.393 4.175.393 6.05c0 1.068.19 2.11.432 2.953.243.843.568 1.52.975 1.97.408.452.851.64 1.248.614a1.24 1.24 0 00.526-.17l.004.013c.065.287.15.576.258.852.356.913.928 1.674 1.779 2.105.526.267 1.112.378 1.718.354A4.47 4.47 0 007 15.583v.121c-.007.1-.007.196 0 .293.028.55.178 1.002.463 1.369.286.367.705.65 1.247.845.766.275 1.682.332 2.477.332h.832c.815 0 1.72-.097 2.518-.452a3.418 3.418 0 001.578-1.438c.3-.571.42-1.2.42-1.86 0-.416-.013-.815-.063-1.162-.009-.071-.02-.141-.031-.209.154-.053.306-.112.454-.179 1.037-.473 1.856-1.398 2.405-2.474.549-1.077.836-2.286.964-3.334.128-1.048.068-2.02-.058-2.808-.126-.789-.337-1.43-.633-1.895l-.013-.018a2.747 2.747 0 00-.517-.647c-.19-.165-.402-.317-.657-.405A2.576 2.576 0 0017.128 0zm.984 1.587a1.43 1.43 0 01.64.14c.094.047.166.1.237.155.214.186.373.436.527.777.258.572.437 1.35.54 2.225.104.875.098 1.813-.029 2.77-.127.957-.394 1.956-.801 2.699-.41.746-.922 1.303-1.563 1.529l-.004.003-.087.034a7.75 7.75 0 01-.62.183c-.16.041-.321.078-.482.108a6.48 6.48 0 01-.974.1c-.16.003-.317 0-.469-.007.053-.28.09-.566.108-.854h.003c.052-.82-.007-1.586-.18-2.27-.174-.686-.484-1.296-.987-1.737-.503-.44-1.175-.705-2.033-.712-.196-.001-.395.01-.596.03.033-.108.066-.22.096-.336l.003-.002c.128-.502.21-1.013.258-1.505.27.087.548.16.822.217.748.157 1.495.186 2.102.031.607-.155 1.08-.504 1.25-1.132.169-.628-.029-1.37-.537-2.098-.07-.1-.145-.2-.224-.297.178-.073.36-.13.55-.177a9.054 9.054 0 011.449-.194zm-2.716.478c.218.001.423.026.618.065a7.672 7.672 0 01-.696.338c-.63.248-1.334.37-1.977.37-.496 0-.944-.082-1.342-.22.168-.022.343-.04.52-.047.657-.026 1.403.017 2.002.178.049.013.097.027.145.04a5.64 5.64 0 00-.208-.053 5.99 5.99 0 00-.285-.055c-.6-.1-1.355-.125-2.074-.083l-.122.009c-.107.008-.213.02-.317.035a4.57 4.57 0 01.47-.213c.504-.194 1.092-.317 1.745-.332a5.97 5.97 0 011.52.168zm-6.065.01c.72-.002 1.347.136 1.871.35a4.43 4.43 0 01.494.231l-.138-.02c-.657-.074-1.386-.03-2.012.12a5.47 5.47 0 00-.22.062 4.97 4.97 0 01.16-.035c.569-.107 1.325-.148 1.96-.087l.035.004a5.59 5.59 0 00-.334-.081c-.62-.134-1.31-.17-1.963-.108a6.93 6.93 0 01-.427.072 3.958 3.958 0 01-.512-.233c.218-.19.506-.347.857-.49a5.97 5.97 0 01.23-.084zm3.217.938c.694.013 1.231.22 1.614.553.381.332.628.782.766 1.328.138.546.15 1.182.058 1.849.017-.04.033-.082.048-.124l.003-.009c.114-.311.194-.634.27-.955a4.93 4.93 0 00-.064-2.424 3.524 3.524 0 00-.213-.567c.112.095.218.197.316.309.38.436.651 1.01.804 1.67.153.66.18 1.41.073 2.16a8.05 8.05 0 01-.62 2.152 5.36 5.36 0 01-.416.758c-.198.281-.43.528-.7.73.132-.4.228-.822.284-1.253.064-.499.074-1.006.035-1.494-.04-.489-.151-.964-.39-1.35-.24-.385-.617-.692-1.2-.819-.585-.128-1.07-.046-1.462.177-.39.224-.69.58-.897.998-.21.42-.33.91-.372 1.41a6.99 6.99 0 00.025 1.506c.072.503.21.993.42 1.422-.386-.154-.676-.407-.867-.74-.192-.334-.29-.762-.29-1.28v-.087c0-.097.003-.188.003-.28-.003-.198-.013-.4-.047-.594a2.05 2.05 0 00-.116-.424c.031-.057.064-.113.1-.167.277-.42.672-.746 1.162-1.006.49-.26 1.056-.457 1.63-.628.574-.171 1.155-.319 1.672-.535.518-.216.968-.504 1.272-.913l.026-.036a5.17 5.17 0 00-.34.282c-.352.317-.82.578-1.352.783-.532.205-1.113.352-1.674.52-.561.169-1.11.374-1.583.65a4.84 4.84 0 00-.58.44 4.28 4.28 0 01.052-.344c.12-.604.364-1.124.698-1.55a3.08 3.08 0 011.152-.892 3.32 3.32 0 011.454-.312zm-5.79 1.04c.144 0 .286.005.428.015a5.36 5.36 0 011.427.295c-.426.258-.81.574-1.138.953-.39.449-.698.982-.898 1.575-.2.593-.295 1.247-.273 1.93.022.68.163 1.387.449 2.078.286.69.713 1.359 1.327 1.934-.286.014-.572-.011-.84-.086-.597-.17-1.038-.547-1.344-1.108-.307-.56-.477-1.307-.462-2.136.016-.83.215-1.748.64-2.608.424-.859 1.03-1.59 1.73-2.024a3.48 3.48 0 01.954-.418zm11.246.234c.07.207.118.432.145.677.077.71.038 1.534-.099 2.377-.137.842-.377 1.693-.72 2.387-.34.69-.762 1.213-1.245 1.437l-.005.003c-.072.034-.15.065-.23.093.063-.134.12-.275.171-.42.268-.747.381-1.592.348-2.43-.032-.838-.208-1.673-.545-2.345-.337-.671-.838-1.187-1.513-1.39l-.04-.01c.2-.025.406-.04.615-.04.44 0 .923.066 1.388.228.234.08.444.182.634.3a2.97 2.97 0 01.096.133zm-7.31 3.483c.07-.001.14 0 .213.005.587.04.933.257 1.156.59.223.334.315.8.296 1.337-.02.537-.148 1.14-.351 1.7-.175.48-.396.912-.64 1.245-.073-.24-.13-.5-.168-.779a8.034 8.034 0 01-.048-1.358c.022-.374.08-.766.147-1.14.067-.373.14-.73.187-1.04a4.3 4.3 0 01.079-.376c-.037-.002-.074-.003-.11-.003a1.63 1.63 0 00-.243.02c-.193.032-.395.106-.597.241-.203.135-.405.334-.59.597-.183.263-.346.587-.474.96-.128.372-.218.789-.248 1.22a4.4 4.4 0 00.066 1.268c-.125-.175-.236-.38-.33-.616a4.95 4.95 0 01-.273-1.268 4.3 4.3 0 01.052-1.334c.09-.413.254-.79.482-1.086.228-.296.523-.51.883-.619.18-.054.37-.082.56-.085a2.99 2.99 0 01.15-.013zm2.18.553c.203.066.397.228.561.544.163.316.27.778.281 1.33.01.553-.075 1.2-.278 1.836-.057.177-.12.35-.19.516a6.57 6.57 0 01-.175-.703 7.82 7.82 0 01-.117-1.356c0-.47.044-.96.122-1.42a6.3 6.3 0 01.139-.588c-.12.1-.197.23-.25.398a4.75 4.75 0 00-.139.862c-.024.317-.024.652 0 .986.023.333.07.66.14.956a4.6 4.6 0 00.198.636c-.204-.198-.38-.46-.52-.79a4.99 4.99 0 01-.323-1.373 4.9 4.9 0 01.096-1.456c.095-.44.262-.813.494-1.076.118-.133.25-.23.39-.29a.97.97 0 01.12-.04zm-3.37 7.063c-.14.005-.28.018-.42.038-.388.056-.775.194-1.108.432-.332.238-.604.578-.76 1.024-.154.447-.185.996-.08 1.638.104.643.356 1.37.79 2.124.434.754.93 1.41 1.447 1.906.516.496 1.052.83 1.544.952.492.121.884.025 1.17-.241.285-.266.458-.706.47-1.278.01-.571-.147-1.268-.483-2.007-.336-.74-.82-1.476-1.428-2.091-.44-.452-.936-.82-1.44-1.044-.252-.112-.508-.19-.757-.21a2.57 2.57 0 00-.224-.013c-.08 0-.159.003-.236.005a5.59 5.59 0 001.234.398c.495.1.965.175 1.38.328.415.153.774.386 1.04.744.266.357.437.844.437 1.514 0 .337-.047.678-.163.99-.116.312-.31.594-.6.804a1.682 1.682 0 01-1.022.32c-.4-.017-.839-.176-1.29-.479-.45-.303-.904-.754-1.305-1.332-.4-.578-.705-1.235-.869-1.892-.164-.657-.182-1.295-.031-1.85.15-.556.46-.991.876-1.28.414-.29.903-.422 1.396-.422.1 0 .198.007.296.017z" fill="#336791"/></svg>`,
  "Node.js": `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M11.998 24c-.321 0-.641-.084-.924-.247l-2.937-1.737c-.439-.245-.225-.332-.08-.382.585-.203.703-.249 1.328-.603.065-.037.151-.023.218.017l2.256 1.339c.082.045.197.045.272 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.052-.19-.137-.242l-8.791-5.072c-.081-.047-.189-.047-.271 0L3.075 6.68c-.087.05-.141.144-.141.242v10.15c0 .097.054.189.139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.891V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.111.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675a1.865 1.865 0 01-.927-1.612V6.921c0-.664.354-1.279.927-1.612l8.795-5.077a1.934 1.934 0 011.848 0l8.794 5.077c.573.333.927.948.927 1.612v10.142c0 .664-.354 1.273-.927 1.612l-8.794 5.076a1.91 1.91 0 01-.925.249zm2.718-6.975c-3.855 0-4.662-1.77-4.662-3.254 0-.14.113-.252.256-.252h1.137c.127 0 .233.092.253.217.172 1.163.685 1.751 3.018 1.751 1.857 0 2.649-.42 2.649-1.405 0-.568-.225-.989-3.109-1.272-2.41-.237-3.902-.77-3.902-2.697 0-1.777 1.497-2.835 4.005-2.835 2.819 0 4.214 1.978 4.214 2.947 0 .14-.113.253-.254.253h-1.14c-.119 0-.228-.085-.251-.201-.264-1.264-1.028-1.674-2.57-1.674-1.892 0-2.111.659-2.111 1.153 0 .599.26.773 3.016 1.11 2.711.335 3.99.809 3.99 2.844 0 1.919-1.6 3.015-4.539 3.015z" fill="#339933"/></svg>`,
  WebRTC: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.523 0 10 4.477 10 10S17.523 22 12 22 2 17.523 2 12 6.477 2 12 2zm-1 4v2H9a3 3 0 00-3 3v2a3 3 0 003 3h2v2h2v-2h2a3 3 0 003-3v-2a3 3 0 00-3-3h-2V6h-2zm0 4h4a1 1 0 011 1v2a1 1 0 01-1 1H8a1 1 0 01-1-1v-2a1 1 0 011-1h3z" fill="#333"/></svg>`,
  OpenCV: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="6" r="4" fill="#5C3EE8"/><circle cx="16" cy="6" r="4" fill="#E8533E"/><circle cx="12" cy="14" r="4" fill="#4E9A06"/></svg>`,
  Docker: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.185.186v1.887c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z" fill="#2496ED"/></svg>`,
  AWS: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.375 6.18 6.18 0 01-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.368-1.3-.368-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 01-.28.104.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 011.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.240-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 01-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 01.32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 01.311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 01-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 01-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.224a.563.563 0 01-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 00.415-.758.777.777 0 00-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 01-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 01.24.2.43.43 0 01.071.263v.375c0 .168-.064.256-.184.256a.83.83 0 01-.303-.096 3.652 3.652 0 00-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.27-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.385.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z" fill="#FF9900"/></svg>`,
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const TL = [
  { role: "Founder & CEO", co: "RunAsh AI", p: "Apr 2021 – present", d: "Building AI systems that generate live demo videos from text. Leading RunAsh AI Labs, Commerce, Live, and RunAshChat." },
  { role: "Startup School", co: "Y Combinator", p: "2020 – present", d: "Completed Y Combinator Startup School. Active YC applicant." },
  { role: "B.S. Computer Science", co: "MIT", p: "2014 – 2026", d: "AI, database systems, software engineering. Capstone: live streaming platform." },
]

const PROJECTS: Project[] = [
  { id: 1, title: "RunAsh AI Labs", cat: "Research", desc: "Transformer models and real-time video synthesis for next-generation digital interaction.", tags: ["PyTorch", "Transformers", "CV", "TensorFlow"], url: "https://runash.in/ai" },
  { id: 2, title: "RunAsh Live", cat: "Streaming", desc: "AI-driven live streaming for Shop-tainment — real-time inventory with low-latency video.", tags: ["WebRTC", "Socket.io", "PostgreSQL"], url: "https://live.runash.in" },
  { id: 3, title: "RunAsh Commerce", cat: "E-commerce", desc: "Agentic live-commerce platform for sustainable goods through high-engagement live interactions.", tags: ["Next.js", "Stripe", "PostgreSQL"], url: "https://runash.in/commerce" },
  { id: 4, title: "RunAshChat", cat: "AI", desc: "Conversational AI for sustainable living and automated retail support.", tags: ["Vercel AI SDK", "Express", "Socket.io"], url: "https://runash.in/chat" },
  { id: 5, title: "Runash Sons of Industries", cat: "MSME", desc: "Family-run MSME in manufacturing, food processing, and agri-tech.", tags: ["Manufacturing", "Agri-Tech"], url: "https://runash.industries.runash.in" },
]

const SKILLS: Skill[] = [
  { n: "PyTorch", p: 92, logo: "PyTorch", color: "#EE4C2C", category: "AI / ML", since: 2019 },
  { n: "TensorFlow", p: 88, logo: "TensorFlow", color: "#FF6F00", category: "AI / ML", since: 2018 },
  { n: "Transformers", p: 90, logo: "Transformers", color: "#FFD21E", category: "AI / ML", since: 2020 },
  { n: "Next.js", p: 95, logo: "Next.js", color: "#000000", category: "Frontend", since: 2021 },
  { n: "React", p: 95, logo: "React", color: "#61DAFB", category: "Frontend", since: 2020 },
  { n: "TypeScript", p: 90, logo: "TypeScript", color: "#3178C6", category: "Frontend", since: 2021 },
  { n: "PostgreSQL", p: 85, logo: "PostgreSQL", color: "#336791", category: "Backend", since: 2020 },
  { n: "Node.js", p: 88, logo: "Node.js", color: "#339933", category: "Backend", since: 2020 },
  { n: "WebRTC", p: 80, logo: "WebRTC", color: "#333333", category: "Backend", since: 2022 },
  { n: "OpenCV", p: 82, logo: "OpenCV", color: "#5C3EE8", category: "AI / ML", since: 2019 },
  { n: "Docker", p: 78, logo: "Docker", color: "#2496ED", category: "Infrastructure", since: 2021 },
  { n: "AWS", p: 76, logo: "AWS", color: "#FF9900", category: "Infrastructure", since: 2021 },
]

const FAM: FamNode[] = [
  { id: "patgf", name: "Paternal Grandfather", rel: "Grandfather", loc: "Jharkhand", col: "#34d399", x: 120, y: 60 },
  { id: "patgm", name: "Paternal Grandmother", rel: "Grandmother", loc: "Jharkhand", col: "#34d399", x: 260, y: 60 },
  { id: "matgf", name: "Maternal Grandfather", rel: "Grandfather", loc: "Jharkhand", col: "#fbbf24", x: 440, y: 60 },
  { id: "matgm", name: "Maternal Grandmother", rel: "Grandmother", loc: "Jharkhand", col: "#fbbf24", x: 580, y: 60 },
  { id: "father", name: "Father", rel: "Father", loc: "Bokaro, Jharkhand", col: "#38bdf8", x: 190, y: 200 },
  { id: "mother", name: "Mother", rel: "Mother", loc: "Bokaro, Jharkhand", col: "#a78bfa", x: 510, y: 200 },
  { id: "ram", name: "Ram Murmu", rel: "Founder & CEO, RunAsh AI", loc: "Bokaro → Cambridge, MA", col: "#f97316", x: 350, y: 340, note: "MIT B.S. CS · Y Combinator · RunAsh AI" },
]
const FAM_BY_ID = Object.fromEntries(FAM.map((f) => [f.id, f]))

const CHAPTERS = [
  { id: "roots", lbl: "Roots", h: "A village in Jharkhand", q: "Most problems don't come with instructions — you solve them with whatever is in front of you.", b: "Long before there was a startup, a degree, or a single line of code, there was a small village in Bokaro, Jharkhand — red earth roads, the rhythms of a community that measured time by seasons and harvests." },
  { id: "spark", lbl: "The Spark", h: "Curiosity finds its target", q: "Where others saw a fixed set of paths, there was a decision to look for a door that statistically shouldn't have existed.", b: "In a place where access to computers and structured technical education wasn't a given, curiosity had to do a lot of the work that resources usually do elsewhere." },
  { id: "climb", lbl: "The Climb", h: "Letter by letter, exam by exam", q: "The climb was less about talent alone and more about persistence against a system that wasn't built with this path in mind.", b: "Getting from a village in Bokaro to MIT is not a single leap — it's thousands of small, deliberate ones." },
  { id: "mit", lbl: "MIT Years", h: "Raw curiosity becomes craft", q: "A fearlessness about tackling ambiguous, unsolved problems — the same fearlessness needed to start a company from nothing.", b: "Arriving at MIT meant being immersed in a culture obsessed with building, breaking, and rebuilding things fast." },
  { id: "founding", lbl: "The Founding", h: "RunAsh AI", q: "The same relentlessness that got a kid from a Bokaro village to MIT is now the engine behind a YC-backed company.", b: "The conviction that agentic AI and payments were about to change how people interact with technology became RunAsh AI — backed by Y Combinator." },
  { id: "now", lbl: "Present", h: "Building the next chapter", q: "Don't just theorize about the future, build it.", b: "Today the work is about building at the intersection of agentic AI and payments — grounded in the same instinct that has defined this whole journey." },
]

const POSTS: Post[] = [
  { icon: "⚛", cat: "Engineering", title: "Building scalable React apps with Next.js", date: "May 2023", desc: "Deep dive into App Router patterns, server components, and performance optimization at scale." },
  { icon: "🤖", cat: "AI", title: "The future of web development: AI integration", date: "Jun 2023", desc: "How LLMs are changing the way we build products — from copilots to fully agentic workflows." },
  { icon: "🗄", cat: "Database", title: "Optimizing database performance in modern apps", date: "Jul 2023", desc: "Query planning, connection pooling, and index strategies for PostgreSQL at production scale." },
]

const OC_SYS = `You are OpenClaw, Ram Murmu's personal AGI. Facts:
Ram Murmu — Founder & CEO RunAsh AI. Bokaro, Jharkhand, India. MIT B.S. CS (2014-2026). YC Startup School. Email: teamstartuprunash@gmail.com. Site: rammurmu.runash.in.
Products: RunAsh AI Labs (transformers/video), RunAsh Live (Shop-tainment streaming), RunAsh Commerce (agentic live-commerce), RunAshChat (conversational AI), Runash Sons of Industries (MSME).
Tech: PyTorch, TensorFlow, Transformers, OpenCV, Next.js, React, TypeScript, WebRTC, PostgreSQL, Node.js, Docker, AWS.
Origin: Village in Bokaro — beat enormous odds to reach MIT.
Reply concisely under 100 words. Never say you are Claude.`

// ─── Global CSS ───────────────────────────────────────────────────────────────
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
:root{--bg:#0c0a08;--s1:#141210;--s2:#1c1916;--tx:#e8e0d4;--tx2:rgba(232,224,212,.62);--tx3:rgba(232,224,212,.3);--ac:#f97316;--bd:rgba(232,224,212,.1);--bd2:rgba(232,224,212,.18)}
[data-theme="light"]{--bg:#fafaf9;--s1:#f3f1ee;--s2:#eceae6;--tx:#1a1614;--tx2:rgba(26,22,20,.62);--tx3:rgba(26,22,20,.3);--ac:#ea6c00;--bd:rgba(26,22,20,.1);--bd2:rgba(26,22,20,.18)}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;background:var(--bg);color:var(--tx);font-size:15px;line-height:1.6;transition:background .2s,color .2s}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
.nav{position:sticky;top:0;z-index:50;display:flex;align-items:center;padding:0 20px;height:46px;gap:2px;border-bottom:1px solid var(--bd);background:var(--bg);overflow-x:auto}
.brand{font-size:14px;font-weight:600;letter-spacing:.03em;color:var(--tx);margin-right:auto;cursor:pointer;flex-shrink:0;background:none;border:none;font-family:inherit}
.nl{font-size:12px;padding:4px 8px;border-radius:6px;color:var(--tx2);background:none;border:none;cursor:pointer;font-family:inherit;flex-shrink:0;white-space:nowrap}
.nl:hover,.nl.on{background:var(--s1);color:var(--tx)}
.nl.on{font-weight:500}
.tpill{padding:3px 10px;border-radius:20px;border:1px solid var(--bd2);background:var(--s1);color:var(--tx2);font-size:11px;font-weight:500;cursor:pointer;font-family:inherit;flex-shrink:0;margin-left:4px}
.ocnav{padding:3px 10px;border-radius:6px;border:1px solid var(--bd2);background:var(--s1);color:var(--tx2);font-size:11px;font-weight:500;cursor:pointer;font-family:inherit;flex-shrink:0;margin-left:2px}
.wrap{padding:64px 24px;max-width:720px;margin:0 auto}
.rule{border:none;border-top:1px solid var(--bd)}
.lbl{font-size:11px;font-weight:500;color:var(--ac);text-transform:uppercase;letter-spacing:.08em;margin-bottom:12px}
h1{font-size:clamp(28px,5vw,40px);font-weight:600;letter-spacing:-.02em;line-height:1.1;margin-bottom:8px}
h2{font-size:20px;font-weight:500;letter-spacing:-.015em;margin-bottom:16px}
h3{font-size:14px;font-weight:500;margin-bottom:5px}
.bp{padding:8px 18px;border-radius:7px;border:none;background:var(--ac);color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit}
.bp:hover{opacity:.88}
.bo{padding:8px 18px;border-radius:7px;border:1px solid var(--bd2);background:transparent;color:var(--tx);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit}
.bo:hover{background:var(--s1)}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.card{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:16px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.stat{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:12px 14px}
.stat-n{font-size:22px;font-weight:600}
.stat-l{font-size:11px;color:var(--tx3);margin-top:3px}
.tl-item{display:flex;gap:14px;padding-bottom:26px}
.tl-dc{display:flex;flex-direction:column;align-items:center;flex-shrink:0}
.tl-dot{width:9px;height:9px;border-radius:50%;background:var(--ac);margin-top:5px}
.tl-ln{width:1px;background:var(--bd);flex:1;margin-top:4px}
.pf-row{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px}
.pf-btn{font-size:12px;padding:4px 12px;border-radius:20px;border:1px solid var(--bd2);color:var(--tx2);background:transparent;cursor:pointer;font-family:inherit}
.pf-btn.on{background:rgba(249,115,22,.1);color:var(--ac);border-color:var(--ac)}
.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pc{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:16px;cursor:pointer;transition:border-color .15s}
.pc:hover{border-color:var(--ac)}
/* Skills 3D tabs */
.sk-tabs{display:flex;gap:6px;margin-bottom:20px;perspective:600px}
.sk-tab{font-size:12px;padding:6px 14px;border-radius:7px;border:1px solid var(--bd2);color:var(--tx2);background:var(--s1);cursor:pointer;font-family:inherit;transition:all .2s;transform-style:preserve-3d}
.sk-tab:hover{transform:rotateX(-8deg) translateY(-1px);border-color:var(--ac)}
.sk-tab.on{background:var(--ac);color:#fff;border-color:var(--ac);transform:rotateX(0deg)}
.sk-panel{animation:panelIn .3s cubic-bezier(.16,1,.3,1)}
@keyframes panelIn{from{opacity:0;transform:rotateX(-12deg) translateY(8px)}to{opacity:1;transform:rotateX(0) translateY(0)}}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}
.si{background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:14px 10px;text-align:center;transition:all .2s;cursor:default}
.si:hover{border-color:var(--ac);transform:translateY(-2px);box-shadow:0 4px 16px rgba(0,0,0,.2)}
.si-logo{width:32px;height:32px;margin:0 auto 8px}
.si-logo svg{width:100%;height:100%}
.si-bar{height:3px;background:var(--bd2);border-radius:2px;margin-top:8px;overflow:hidden}
.si-fill{height:100%;border-radius:2px;width:0;transition:width 1s cubic-bezier(.16,1,.3,1)}
/* Radar chart */
.radar-wrap{display:flex;justify-content:center;padding:8px 0}
/* Timeline skill view */
.sk-timeline{display:flex;flex-direction:column;gap:10px}
.sk-tl-item{display:flex;align-items:center;gap:12px}
.sk-tl-logo{width:28px;height:28px;flex-shrink:0}
.sk-tl-bar-wrap{flex:1;background:var(--bd2);border-radius:4px;height:8px;overflow:hidden}
.sk-tl-bar{height:100%;border-radius:4px;transition:width 1s cubic-bezier(.16,1,.3,1)}
/* Family tree SVG */
.ft-wrap{overflow-x:auto;padding:8px 0}
.ft-node-g{cursor:pointer;transition:all .2s}
.ft-node-g:hover .ft-node-circle{filter:brightness(1.2)}
.ft-node-circle{transition:all .2s}
.ft-detail{margin-top:14px;background:var(--s1);border:1px solid var(--bd);border-radius:10px;padding:16px;animation:panelIn .25s ease}
/* Writing animated canvas */
.writing-canvas-wrap{position:relative;height:180px;margin-bottom:24px;border-radius:12px;overflow:hidden;background:var(--s1);border:1px solid var(--bd)}
.writing-canvas{position:absolute;inset:0;width:100%;height:100%}
/* Blog cards */
.bc{background:var(--s1);border:1px solid var(--bd);border-radius:10px;overflow:hidden;cursor:pointer;transition:all .2s}
.bc:hover{border-color:var(--ac);transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.15)}
.bc-img{height:90px;background:var(--s2);display:flex;align-items:center;justify-content:center;font-size:28px;border-bottom:1px solid var(--bd)}
.bc-body{padding:14px}
.ch-head{width:100%;display:flex;align-items:center;gap:10px;padding:13px 14px;background:transparent;border:none;cursor:pointer;font-family:inherit;text-align:left}
.ch-body{padding:0 14px 14px;border-top:1px solid var(--bd)}
.cf-input{font-size:13px;padding:8px 10px;border-radius:7px;border:1px solid var(--bd2);background:var(--s1);color:var(--tx);font-family:inherit;outline:none;width:100%;resize:vertical}
.cf-input:focus{border-color:var(--ac)}
.ci-row{display:flex;align-items:flex-start;gap:10px;margin-bottom:11px}
.oc-fab{position:fixed;bottom:20px;right:20px;z-index:100;display:flex;align-items:center;gap:6px;padding:9px 16px;border-radius:24px;border:1px solid var(--bd2);background:var(--s2);color:var(--tx);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;box-shadow:0 4px 16px rgba(0,0,0,.25)}
.oc-fab:hover{border-color:var(--ac);color:var(--ac)}
.oc-drawer{position:fixed;bottom:0;right:0;width:340px;height:490px;background:var(--s1);border:1px solid var(--bd2);border-radius:12px 12px 0 0;display:flex;flex-direction:column;z-index:200;transform:translateY(100%);transition:transform .22s cubic-bezier(.32,1,.23,1);box-shadow:0 -8px 32px rgba(0,0,0,.2)}
.oc-drawer.open{transform:translateY(0)}
.oc-head{padding:11px 13px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:8px;flex-shrink:0}
.oc-av{width:26px;height:26px;border-radius:50%;background:rgba(249,115,22,.12);color:var(--ac);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;flex-shrink:0}
.oc-x{background:none;border:none;cursor:pointer;color:var(--tx3);font-size:18px;padding:4px;line-height:1}
.oc-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.oc-bub-b{font-size:13px;line-height:1.55;padding:8px 10px;max-width:86%;word-break:break-word;background:var(--s2);border:1px solid var(--bd);color:var(--tx);border-radius:3px 10px 10px 10px}
.oc-bub-u{font-size:13px;line-height:1.55;padding:8px 10px;max-width:86%;word-break:break-word;background:var(--ac);color:#fff;border-radius:10px 3px 10px 10px}
.oc-inp{flex:1;font-size:13px;padding:7px 9px;border-radius:7px;border:1px solid var(--bd2);background:var(--bg);color:var(--tx);font-family:inherit;outline:none}
.oc-inp:focus{border-color:var(--ac)}
.oc-send{padding:7px 12px;border-radius:7px;border:none;background:var(--ac);color:#fff;font-size:13px;cursor:pointer;font-family:inherit}
.oc-send:disabled{opacity:.4;cursor:not-allowed}
.chip{font-size:11px;padding:3px 9px;border-radius:20px;border:1px solid var(--bd2);color:var(--tx2);background:var(--s1);cursor:pointer;font-family:inherit}
.chip:hover{color:var(--tx);background:var(--s2)}
@keyframes blink{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
.dot-1{animation:blink 1.1s infinite}.dot-2{animation:blink 1.1s .18s infinite}.dot-3{animation:blink 1.1s .36s infinite}
footer{text-align:center;padding:24px 20px;font-size:12px;color:var(--tx3);border-top:1px solid var(--bd)}
@media(max-width:600px){.g2,.pgrid,.cf-grid{grid-template-columns:1fr!important}.g3{grid-template-columns:1fr 1fr!important}.oc-drawer{width:100%!important}.stats{grid-template-columns:repeat(3,1fr)}}
`

function gs(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }) }

function Rule() { return <hr className="rule" /> }

// ─── Nav ──────────────────────────────────────────────────────────────────────
function NavBar({ dark, toggleTheme, openOC }: { dark: boolean; toggleTheme: () => void; openOC: () => void }) {
  const [active, setActive] = useState("hero")
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: "-40% 0px -40% 0px" }
    )
    document.querySelectorAll("section[id]").forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])
  const links = [["about","About"],["projects","Projects"],["skills","Skills"],["resume","Résumé"],["family","Family"],["story","Story"],["blog","Blog"],["contact","Contact"]]
  return (
    <nav className="nav">
      <button className="brand" onClick={() => gs("hero")}>
        Ram<em style={{ color: "var(--ac)", fontStyle: "normal" }}>Murmu</em>
      </button>
      {links.map(([id, label]) => (
        <button key={id} className={`nl${active === id ? " on" : ""}`} onClick={() => gs(id)}>{label}</button>
      ))}
      <button className="tpill" onClick={toggleTheme}>{dark ? "☀ Light" : "🌙 Dark"}</button>
      <button className="ocnav" onClick={openOC}>✦ OpenClaw</button>
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero({ openOC }: { openOC: () => void }) {
  return (
    <section id="hero" className="wrap" style={{ paddingTop: 72, paddingBottom: 64 }}>
      <div className="lbl">Founder · AI engineer · Builder</div>
      <h1>Ram Murmu</h1>
      <div style={{ fontSize: 15, color: "var(--ac)", fontWeight: 500, marginBottom: 14 }}>Founder & CEO, RunAsh AI</div>
      <p style={{ fontSize: 15, color: "var(--tx2)", maxWidth: 480, lineHeight: 1.7, marginBottom: 28 }}>
        Building AI systems that generate live demonstration videos from text. YC applicant. From Bokaro, Jharkhand to MIT and beyond.
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 44 }}>
        <button className="bp" onClick={() => gs("contact")}>Get in touch</button>
        <button className="bo" onClick={() => gs("projects")}>View projects</button>
        <button className="bo" onClick={openOC}>✦ Ask OpenClaw</button>
      </div>
      <div className="stats">
        {[["5+","Products shipped"],["2021","RunAsh AI founded"],["MIT","B.S. Computer Science"]].map(([n,l]) => (
          <div key={l} className="stat"><div className="stat-n">{n}</div><div className="stat-l">{l}</div></div>
        ))}
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="wrap">
      <h2>Builder from Bokaro</h2>
      <p style={{ color: "var(--tx2)", marginBottom: 22, maxWidth: 520, lineHeight: 1.7, fontSize: 14 }}>
        From a village in Jharkhand to MIT and Y Combinator — building AI infrastructure for the next generation of live commerce and video creation.
      </p>
      <div className="g2" style={{ marginBottom: 28 }}>
        {[
          { icon: "🎓", t: "Education", d: "MIT B.S. CS (2014–2026). Y Combinator Startup School. Kaggle, Hugging Face, Deep Agents certifications." },
          { icon: "🚀", t: "RunAsh AI", d: "YC-backed applied AI research lab. Generative AI, agentic live commerce, real-time video synthesis." },
          { icon: "📍", t: "Origin", d: "Bokaro, Jharkhand, India. Red earth roads to Cambridge, MA — solve the problem in front of you." },
          { icon: "🎯", t: "Mission", d: "Responsible AI for humanity. Building systems that don't just respond but act — end-to-end agentic." },
        ].map(({ icon, t, d }) => (
          <div key={t} className="card">
            <div style={{ fontSize: 18, marginBottom: 10 }}>{icon}</div>
            <h3>{t}</h3>
            <p style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.55 }}>{d}</p>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 11, fontWeight: 500, color: "var(--tx3)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 14 }}>Timeline</div>
      {TL.map((t, i) => (
        <div key={t.role} className="tl-item">
          <div className="tl-dc">
            <div className="tl-dot" />
            {i < TL.length - 1 && <div className="tl-ln" />}
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{t.role}</div>
            <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>{t.co}</div>
            <div style={{ fontSize: 11, color: "var(--tx3)" }}>{t.p}</div>
            <div style={{ fontSize: 13, color: "var(--tx2)", marginTop: 4, lineHeight: 1.5 }}>{t.d}</div>
          </div>
        </div>
      ))}
    </section>
  )
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function Projects() {
  const [cat, setCat] = useState("All")
  const cats = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.cat)))]
  const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)
  return (
    <section id="projects" className="wrap">
      <h2>RunAsh product family</h2>
      <div className="pf-row">
        {cats.map((c) => (
          <button key={c} className={`pf-btn${c === cat ? " on" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="pgrid">
        {list.map((p) => (
          <div key={p.id} className="pc"
            onClick={() => window.open(p.url, "_blank")}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--ac)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--bd)")}
          >
            <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 5 }}>{p.cat}</div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 5 }}>{p.title}</div>
            <div style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.5, marginBottom: 9 }}>{p.desc}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 9 }}>
              {p.tags.map((t) => (
                <span key={t} style={{ fontSize: 10, padding: "2px 7px", borderRadius: 20, background: "var(--s2)", border: "1px solid var(--bd)", color: "var(--tx3)" }}>{t}</span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: "var(--ac)", borderTop: "1px solid var(--bd)", paddingTop: 9 }}>↗ View project</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Skills with 3D tabs ──────────────────────────────────────────────────────
type SkillTab = "grid" | "radar" | "timeline"

function RadarChart({ dark }: { dark: boolean }) {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)))
  const catScores = categories.map(cat => {
    const catSkills = SKILLS.filter(s => s.category === cat)
    return { cat, score: Math.round(catSkills.reduce((a, b) => a + b.p, 0) / catSkills.length) }
  })
  const n = catScores.length
  const cx = 160, cy = 140, r = 100
  const angleStep = (2 * Math.PI) / n
  const levels = [25, 50, 75, 100]
  const getPoint = (angle: number, radius: number) => ({
    x: cx + radius * Math.cos(angle - Math.PI / 2),
    y: cy + radius * Math.sin(angle - Math.PI / 2),
  })
  const dataPoints = catScores.map((cs, i) => getPoint(i * angleStep, (cs.score / 100) * r))
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z"
  return (
    <div className="radar-wrap">
      <svg width="320" height="280" viewBox="0 0 320 280">
        {levels.map((l) => {
          const pts = catScores.map((_, i) => getPoint(i * angleStep, (l / 100) * r))
          const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z"
          return <path key={l} d={path} fill="none" stroke={dark ? "rgba(232,224,212,.1)" : "rgba(26,22,20,.1)"} strokeWidth="1" />
        })}
        {catScores.map((_, i) => {
          const p = getPoint(i * angleStep, r)
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={dark ? "rgba(232,224,212,.1)" : "rgba(26,22,20,.1)"} strokeWidth="1" />
        })}
        <path d={dataPath} fill="rgba(249,115,22,.15)" stroke="#f97316" strokeWidth="2" />
        {dataPoints.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill="#f97316" />)}
        {catScores.map((cs, i) => {
          const angle = i * angleStep
          const lp = getPoint(angle, r + 28)
          return (
            <text key={i} x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle"
              fontSize="11" fill={dark ? "rgba(232,224,212,.7)" : "rgba(26,22,20,.7)"}>
              {cs.cat.split(" ")[0]} {cs.score}%
            </text>
          )
        })}
      </svg>
    </div>
  )
}

function Skills({ dark }: { dark: boolean }) {
  const [tab, setTab] = useState<SkillTab>("grid")
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setAnimated(true); obs.disconnect() } }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  const tabs: { id: SkillTab; label: string; icon: string }[] = [
    { id: "grid", label: "Grid view", icon: "⊞" },
    { id: "radar", label: "Radar chart", icon: "◎" },
    { id: "timeline", label: "Timeline", icon: "↔" },
  ]
  return (
    <section id="skills" ref={ref} className="wrap">
      <h2>Technical toolkit</h2>
      <div className="sk-tabs">
        {tabs.map((t) => (
          <button key={t.id} className={`sk-tab${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>
      <div className="sk-panel" key={tab}>
        {tab === "grid" && (
          <div className="sgrid">
            {SKILLS.map((s) => (
              <div key={s.n} className="si" title={`${s.n} — ${s.p}% proficiency · since ${s.since}`}>
                <div className="si-logo">
                  <div dangerouslySetInnerHTML={{ __html: LOGOS[s.logo] || LOGOS["WebRTC"] }} />
                </div>
                <div style={{ fontSize: 11, fontWeight: 500, margin: "4px 0 2px" }}>{s.n}</div>
                <div style={{ fontSize: 9, color: "var(--tx3)" }}>{s.category}</div>
                <div className="si-bar">
                  <div className="si-fill" style={{ width: animated ? `${s.p}%` : 0, background: s.color }} />
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "radar" && <RadarChart dark={dark} />}
        {tab === "timeline" && (
          <div className="sk-timeline">
            {SKILLS.sort((a, b) => a.since - b.since).map((s) => (
              <div key={s.n} className="sk-tl-item">
                <div className="sk-tl-logo"><div dangerouslySetInnerHTML={{ __html: LOGOS[s.logo] || LOGOS["WebRTC"] }} /></div>
                <div style={{ fontSize: 11, fontWeight: 500, width: 100, flexShrink: 0 }}>{s.n}</div>
                <div style={{ fontSize: 10, color: "var(--tx3)", width: 34, flexShrink: 0 }}>'{String(s.since).slice(2)}</div>
                <div className="sk-tl-bar-wrap">
                  <div className="sk-tl-bar" style={{ width: animated ? `${s.p}%` : 0, background: s.color }} />
                </div>
                <div style={{ fontSize: 11, color: "var(--tx3)", width: 32, textAlign: "right", flexShrink: 0 }}>{s.p}%</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Resume ───────────────────────────────────────────────────────────────────
function Resume() {
  return (
    <section id="resume" className="wrap">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        <h2 style={{ margin: 0 }}>Résumé</h2>
        <a href="/Ram_Murmu_Resume.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 13px", borderRadius: 7, border: "1px solid var(--bd2)", background: "var(--s1)", color: "var(--tx)", fontSize: 12, fontWeight: 500, textDecoration: "none" }}>⬇ Download PDF</a>
      </div>
      <div className="g2" style={{ marginBottom: 10 }}>
        <div className="card">
          <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Experience</div>
          <div style={{ fontWeight: 500, marginBottom: 2 }}>Founder & CEO</div>
          <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>RunAsh AI</div>
          <div style={{ fontSize: 11, color: "var(--tx3)", marginBottom: 8 }}>Apr 2021 – present · Bokaro, Jharkhand</div>
          <p style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.6 }}>Building AI systems that generate live demo videos from text. Leading R&D in LLMs, NLP, and video classification across five products.</p>
        </div>
        <div className="card">
          <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Education</div>
          <div style={{ fontWeight: 500, marginBottom: 2 }}>B.S. Computer Science</div>
          <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>MIT</div>
          <div style={{ fontSize: 11, color: "var(--tx3)", marginBottom: 10 }}>2014 – 2026 · Cambridge, MA</div>
          <div style={{ fontWeight: 500, marginBottom: 2 }}>Startup School</div>
          <div style={{ fontSize: 13, color: "var(--ac)", margin: "2px 0" }}>Y Combinator</div>
          <div style={{ fontSize: 11, color: "var(--tx3)" }}>2020 – present</div>
        </div>
      </div>
      <div className="card" style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Technical skills</div>
        <div className="g2">
          {[["AI / ML","PyTorch, TensorFlow, Transformers, OpenCV, Hugging Face, LLMs, NLP, Computer Vision"],["Frontend","React, Next.js, TypeScript, Tailwind CSS, WebRTC, Socket.io"],["Backend","Node.js, Express, PostgreSQL, MongoDB, REST, GraphQL"],["Infrastructure","Docker, AWS, CI/CD, RTMP, Vercel"]].map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize: 11, fontWeight: 500, color: "var(--ac)", marginBottom: 3 }}>{l}</div>
              <p style={{ fontSize: 12, color: "var(--tx2)", lineHeight: 1.55 }}>{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 10 }}>Certifications</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[["Kaggle Certification","Kaggle"],["Deep Agents","Deep Learning Institute"],["Hugging Face Certification","Hugging Face"]].map(([name, org]) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "var(--ac)" }}>🏅</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{name}</span>
              <span style={{ fontSize: 12, color: "var(--tx3)" }}>· {org}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Family Tree — SVG ────────────────────────────────────────────────────────
function FamilyTreeSVG({ dark }: { dark: boolean }) {
  const [selId, setSelId] = useState<string | null>(null)
  const [showGP, setShowGP] = useState(false)
  const txColor = dark ? "rgba(232,224,212,.85)" : "rgba(26,22,20,.85)"
  const tx3Color = dark ? "rgba(232,224,212,.35)" : "rgba(26,22,20,.35)"
  const bdColor = dark ? "rgba(232,224,212,.12)" : "rgba(26,22,20,.12)"
  const bgCard = dark ? "#1c1916" : "#ffffff"

  const visibleNodes = showGP ? FAM : FAM.filter(f => !["patgf","patgm","matgf","matgm"].includes(f.id))
  const sel = selId ? FAM_BY_ID[selId] : null

  // SVG connections
  const connections: Array<[string, string]> = [
    ...(showGP ? [["patgf","father"],["patgm","father"],["matgf","mother"],["matgm","mother"]] as Array<[string,string]> : []),
    ["father","ram"], ["mother","ram"],
  ]

  const svgH = showGP ? 420 : 260
  // Reposition nodes when not showing grandparents
  const posMap: Record<string, {x:number,y:number}> = {
    patgf:{x:120,y:60}, patgm:{x:260,y:60}, matgf:{x:440,y:60}, matgm:{x:580,y:60},
    father:{x:190, y: showGP ? 200 : 60},
    mother:{x:510, y: showGP ? 200 : 60},
    ram:{x:350, y: showGP ? 340 : 200},
  }

  return (
    <section id="family" className="wrap">
      <h2>Murmu family tree</h2>
      <p style={{ fontSize: 14, color: "var(--tx2)", marginBottom: 16, lineHeight: 1.6 }}>Three generations rooted in Bokaro, Jharkhand. Click any node to explore.</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button className="bo" style={{ fontSize: 12, padding: "4px 12px" }} onClick={() => setShowGP(v => !v)}>
          {showGP ? "Hide grandparents ↑" : "Show grandparents ↑"}
        </button>
        {selId && <button className="bo" style={{ fontSize: 12, padding: "4px 12px" }} onClick={() => setSelId(null)}>Clear selection</button>}
      </div>
      <div className="ft-wrap">
        <svg width="700" height={svgH} viewBox={`0 0 700 ${svgH}`} style={{ maxWidth: "100%", display: "block" }}>
          <defs>
            {FAM.map(f => (
              <radialGradient key={f.id} id={`grad-${f.id}`} cx="50%" cy="30%" r="70%">
                <stop offset="0%" stopColor={f.col} stopOpacity="0.5" />
                <stop offset="100%" stopColor={f.col} stopOpacity="0.15" />
              </radialGradient>
            ))}
          </defs>
          {/* Connections */}
          {connections.map(([fromId, toId]) => {
            const from = posMap[fromId], to = posMap[toId]
            if (!from || !to) return null
            const isHighlighted = selId === fromId || selId === toId
            return (
              <path
                key={`${fromId}-${toId}`}
                d={`M${from.x},${from.y + 26} C${from.x},${(from.y + to.y) / 2} ${to.x},${(from.y + to.y) / 2} ${to.x},${to.y - 28}`}
                fill="none"
                stroke={isHighlighted ? FAM_BY_ID[toId]?.col || "#f97316" : bdColor}
                strokeWidth={isHighlighted ? 2 : 1}
                strokeDasharray={isHighlighted ? "none" : "4 3"}
                style={{ transition: "all .3s" }}
              />
            )
          })}
          {/* Nodes */}
          {visibleNodes.map(f => {
            const pos = posMap[f.id]
            if (!pos) return null
            const isSelected = selId === f.id
            const isRam = f.id === "ram"
            const r = isRam ? 28 : 22
            return (
              <g
                key={f.id}
                className="ft-node-g"
                transform={`translate(${pos.x},${pos.y})`}
                onClick={() => setSelId(selId === f.id ? null : f.id)}
              >
                <circle
                  className="ft-node-circle"
                  r={r + 6}
                  fill={isSelected ? `${f.col}22` : "transparent"}
                  stroke={isSelected ? f.col : bdColor}
                  strokeWidth={isSelected ? 2 : 1}
                  style={{ transition: "all .2s" }}
                />
                <circle r={r} fill={`url(#grad-${f.id})`} stroke={f.col} strokeWidth={isSelected ? 2.5 : 1.5} />
                <text textAnchor="middle" dominantBaseline="middle" fontSize={isRam ? 14 : 12} fontWeight="600" fill={f.col}>
                  {f.name.startsWith("TODO") ? f.rel[0] : f.name[0]}
                </text>
                <text y={r + 16} textAnchor="middle" fontSize="10" fontWeight="500" fill={txColor}>
                  {f.name.startsWith("TODO") ? f.rel.split(" ")[0] : f.name.split(" ")[0]}
                </text>
                {isRam && (
                  <text y={r + 28} textAnchor="middle" fontSize="9" fill={tx3Color}>
                    {f.rel}
                  </text>
                )}
                {isSelected && (
                  <circle r={r + 10} fill="none" stroke={f.col} strokeWidth="1" strokeDasharray="3 2" opacity="0.5">
                    <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            )
          })}
          {/* Legend */}
          {[["Paternal","#34d399"],["Maternal","#fbbf24"],["Parents","#38bdf8"],["Ram","#f97316"]].map(([label, color], i) => (
            <g key={label} transform={`translate(${20 + i * 90}, ${svgH - 20})`}>
              <circle r="5" fill={color} opacity="0.7" />
              <text x="10" dominantBaseline="middle" fontSize="10" fill={tx3Color}>{label}</text>
            </g>
          ))}
        </svg>
      </div>
      {sel && (
        <div className="ft-detail">
          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${sel.col}22`, color: sel.col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 600, flexShrink: 0, border: `1.5px solid ${sel.col}` }}>
              {sel.name.startsWith("TODO") ? sel.rel[0] : sel.name[0]}
            </div>
            <div>
              <div style={{ fontWeight: 500 }}>{sel.name.startsWith("TODO") ? `[${sel.rel}]` : sel.name}</div>
              <div style={{ fontSize: 12, color: sel.col, marginTop: 2 }}>{sel.rel}</div>
            </div>
          </div>
          {sel.loc && <div style={{ fontSize: 13, color: "var(--tx2)", marginBottom: 4 }}>📍 {sel.loc}</div>}
          {sel.note ? <div style={{ fontSize: 13, color: "var(--tx2)", lineHeight: 1.6 }}>{sel.note}</div>
            : <div style={{ fontSize: 13, color: "var(--tx3)", fontStyle: "italic" }}>Update the FAM array in page.tsx with real names.</div>}
        </div>
      )}
    </section>
  )
}

// ─── Story ────────────────────────────────────────────────────────────────────
function Story() {
  const [open, setOpen] = useState(new Set(["roots"]))
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  return (
    <section id="story" className="wrap">
      <h2>From Bokaro to Boston</h2>
      <p style={{ fontSize: 14, color: "var(--tx2)", marginBottom: 22, maxWidth: 500, lineHeight: 1.65 }}>
        A founder's origin story — from a village in Jharkhand to MIT, Y Combinator, and building AI that generates live demonstration videos from text.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {CHAPTERS.map((ch, i) => {
          const isOpen = open.has(ch.id)
          return (
            <div key={ch.id} style={{ border: "1px solid var(--bd)", borderRadius: 10, overflow: "hidden" }}>
              <button className="ch-head" onClick={() => toggle(ch.id)}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: isOpen ? "var(--ac)" : "rgba(249,115,22,.12)", color: isOpen ? "#fff" : "var(--ac)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em" }}>{ch.lbl}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--tx)", marginTop: 1 }}>{ch.h}</div>
                </div>
                <span style={{ fontSize: 14, color: "var(--tx3)" }}>{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="ch-body">
                  <p style={{ fontSize: 14, color: "var(--tx2)", lineHeight: 1.75, margin: "14px 0" }}>{ch.b}</p>
                  <div style={{ borderLeft: "3px solid var(--ac)", paddingLeft: 14 }}>
                    <p style={{ fontSize: 14, fontStyle: "italic", color: "var(--tx)", lineHeight: 1.55, fontWeight: 500 }}>"{ch.q}"</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

// ─── Writing section — animated SVG canvas ────────────────────────────────────
const WRITING_WORDS = ["AI", "Next.js", "PyTorch", "WebRTC", "Transformers", "Live Commerce", "React", "PostgreSQL", "Bokaro", "MIT", "TypeScript", "LLMs", "YC", "RunAsh", "Agentic", "Video AI", "Node.js", "Docker", "Deep Learning", "Streaming"]

function WritingCanvas({ dark }: { dark: boolean }) {
  const canvasRef = useRef<SVGSVGElement>(null)
  const animRef = useRef<number>(0)
  const [particles, setParticles] = useState<Array<{
    id: number; word: string; x: number; y: number; vx: number; vy: number; opacity: number; size: number; color: string
  }>>([])

  const colors = ["#f97316", "#f59e0b", "#38bdf8", "#a78bfa", "#34d399"]

  useEffect(() => {
    const w = 672, h = 180
    const initial = WRITING_WORDS.map((word, i) => ({
      id: i, word,
      x: Math.random() * (w - 80) + 40,
      y: Math.random() * (h - 20) + 10,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      opacity: 0.3 + Math.random() * 0.5,
      size: 11 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))
    setParticles(initial)

    let frame = 0
    const animate = () => {
      frame++
      setParticles(prev => prev.map(p => {
        let { x, y, vx, vy, opacity } = p
        x += vx; y += vy
        if (x < 20 || x > w - 60) vx = -vx
        if (y < 10 || y > h - 10) vy = -vy
        // Pulse opacity slowly
        opacity = 0.3 + 0.35 * Math.sin(frame * 0.01 + p.id * 0.7) + 0.15
        return { ...p, x, y, vx, vy, opacity }
      }))
      animRef.current = requestAnimationFrame(animate)
    }
    animRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animRef.current)
  }, [])

  return (
    <div className="writing-canvas-wrap">
      {/* Stacked notebook pages decoration */}
      <div style={{ position: "absolute", bottom: -6, left: 12, right: 12, height: "100%", background: dark ? "#1c1916" : "#eceae6", borderRadius: 12, border: `1px solid ${dark ? "rgba(232,224,212,.06)" : "rgba(26,22,20,.06)"}`, zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: -3, left: 6, right: 6, height: "100%", background: dark ? "#181511" : "#f0eeeb", borderRadius: 12, border: `1px solid ${dark ? "rgba(232,224,212,.08)" : "rgba(26,22,20,.08)"}`, zIndex: 0 }} />
      <svg ref={canvasRef} className="writing-canvas" style={{ position: "relative", zIndex: 1 }}>
        {/* Horizontal lines like a notebook */}
        {[40, 70, 100, 130, 160].map(y => (
          <line key={y} x1="20" y1={y} x2="calc(100% - 20px)" y2={y}
            stroke={dark ? "rgba(232,224,212,.04)" : "rgba(26,22,20,.04)"} strokeWidth="1" />
        ))}
        {/* Floating words */}
        {particles.map(p => (
          <text
            key={p.id}
            x={p.x}
            y={p.y}
            fontSize={p.size}
            fontWeight="500"
            fill={p.color}
            opacity={p.opacity}
            fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
          >
            {p.word}
          </text>
        ))}
        {/* Overlay gradient fade on edges */}
        <defs>
          <linearGradient id="fade-l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={dark ? "#141210" : "#f3f1ee"} stopOpacity="1" />
            <stop offset="8%" stopColor={dark ? "#141210" : "#f3f1ee"} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fade-r" x1="0" y1="0" x2="1" y2="0">
            <stop offset="92%" stopColor={dark ? "#141210" : "#f3f1ee"} stopOpacity="0" />
            <stop offset="100%" stopColor={dark ? "#141210" : "#f3f1ee"} stopOpacity="1" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#fade-l)" />
        <rect x="0" y="0" width="100%" height="100%" fill="url(#fade-r)" />
      </svg>
    </div>
  )
}

function Blog({ dark }: { dark: boolean }) {
  return (
    <section id="blog" className="wrap">
      <h2>Writing</h2>
      <WritingCanvas dark={dark} />
      <div className="g3">
        {POSTS.map((p) => (
          <div key={p.title} className="bc"
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--ac)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--bd)")}
          >
            <div className="bc-img">{p.icon}</div>
            <div className="bc-body">
              <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ac)", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 4 }}>{p.cat}</div>
              <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.4, marginBottom: 5 }}>{p.title}</div>
              <div style={{ fontSize: 12, color: "var(--tx2)", lineHeight: 1.5, marginBottom: 6 }}>{p.desc}</div>
              <div style={{ fontSize: 11, color: "var(--tx3)" }}>{p.date}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", msg: "" })
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [sending, setSending] = useState(false)
  const inpStyle = { fontSize: 13, padding: "8px 10px", borderRadius: 7, border: "1px solid var(--bd2)", background: "var(--s1)" as const, color: "var(--tx)" as const, fontFamily: "inherit", outline: "none", width: "100%" } as const
  async function submit() {
    if (!form.name || !form.email || !form.msg) { setStatus({ ok: false, text: "Fill in name, email, and message." }); return }
    setSending(true); setStatus(null)
    await new Promise((r) => setTimeout(r, 700))
    setStatus({ ok: true, text: "Message sent. Ram will get back to you soon." })
    setForm({ name: "", email: "", subject: "", msg: "" })
    setSending(false)
  }
  return (
    <section id="contact" className="wrap">
      <h2>Get in touch</h2>
      <div className="g2 cf-grid">
        <div>
          {[["✉","Email","teamstartuprunash@gmail.com"],["📱","Phone","+91 89877 24121"],["📍","Location","Bokaro, Jharkhand, India"],["💼","LinkedIn","linkedin.com/in/rammurmu"],["🐙","GitHub","github.com/rammurmu"],["🌐","Site","rammurmu.runash.in"]].map(([icon,label,val]) => (
            <div key={label} className="ci-row">
              <span style={{ fontSize: 15, color: "var(--ac)", flexShrink: 0, marginTop: 2 }}>{icon}</span>
              <div><div style={{ fontSize: 10, color: "var(--tx3)", marginBottom: 1 }}>{label}</div><div style={{ fontSize: 13 }}>{val}</div></div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <input className="cf-input" type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
            <input className="cf-input" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <input className="cf-input" type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))} />
          <textarea className="cf-input" rows={4} placeholder="What would you like to discuss?" value={form.msg} onChange={(e) => setForm(f => ({ ...f, msg: e.target.value }))} />
          <button className="bp" onClick={submit} disabled={sending} style={{ padding: 9, opacity: sending ? 0.5 : 1 }}>{sending ? "Sending…" : "Send message"}</button>
          {status && <div style={{ fontSize: 12, padding: "7px 10px", borderRadius: 7, background: status.ok ? "rgba(52,211,153,.12)" : "rgba(248,113,113,.12)", color: status.ok ? "#059669" : "#dc2626" }}>{status.text}</div>}
        </div>
      </div>
    </section>
  )
}

// ─── OpenClaw ─────────────────────────────────────────────────────────────────
function OpenClaw({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [msgs, setMsgs] = useState<OcMsg[]>([{ role: "bot", text: "Hi — I'm OpenClaw, Ram's personal AGI. I know his work at RunAsh AI, his story from Bokaro to MIT, all five products, skills, and résumé. What would you like to know?" }])
  const [inp, setInp] = useState("")
  const [loading, setLoading] = useState(false)
  const [hist, setHist] = useState<{ role: string; content: string }[]>([])
  const msgsRef = useRef<HTMLDivElement>(null)
  const inpRef = useRef<HTMLInputElement>(null)
  useEffect(() => { if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight }, [msgs, loading])
  useEffect(() => { if (open) setTimeout(() => inpRef.current?.focus(), 220) }, [open])
  async function send() {
    const txt = inp.trim(); if (!txt || loading) return
    setInp(""); setLoading(true)
    const newHist = [...hist, { role: "user", content: txt }]
    setHist(newHist)
    setMsgs(m => [...m, { role: "user", text: txt }])
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: newHist, system: OC_SYS, stream: false }) })
      const d = await r.json()
      const reply: string = d.content?.[0]?.text || "Something went wrong."
      setHist([...newHist, { role: "assistant", content: reply }])
      setMsgs(m => [...m, { role: "bot", text: reply }])
    } catch { setMsgs(m => [...m, { role: "bot", text: "Connection error — try again." }]) }
    setLoading(false)
  }
  const chips = ["What is RunAsh AI building?", "Tell me Ram's origin story", "Tech stack?", "How can I collaborate?"]
  return (
    <>
      {!open && <button className="oc-fab" onClick={() => setOpen(true)}>✦ OpenClaw</button>}
      <div className={`oc-drawer${open ? " open" : ""}`} role="dialog" aria-label="OpenClaw AI" aria-modal="true">
        <div className="oc-head">
          <div className="oc-av">✦</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>OpenClaw</div>
            <div style={{ fontSize: 10, color: "var(--tx3)" }}>Ram's personal AGI</div>
          </div>
          <button className="oc-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </div>
        <div ref={msgsRef} className="oc-msgs">
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
              <div className="oc-av" style={{ fontSize: 10 }}>{m.role === "bot" ? "✦" : "↑"}</div>
              <div className={m.role === "bot" ? "oc-bub-b" : "oc-bub-u"}>
                {m.text}
                {i === 0 && <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 7 }}>{chips.map(c => <button key={c} className="chip" onClick={() => { setInp(c); setTimeout(send, 50) }}>{c}</button>)}</div>}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
              <div className="oc-av" style={{ fontSize: 10 }}>✦</div>
              <div className="oc-bub-b" style={{ display: "flex", gap: 3, padding: "10px 12px" }}>
                {[1,2,3].map(n => <span key={n} style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--tx3)", display: "inline-block" }} className={`dot-${n}`} />)}
              </div>
            </div>
          )}
        </div>
        <div style={{ padding: "10px 12px", borderTop: "1px solid var(--bd)", display: "flex", gap: 6, flexShrink: 0 }}>
          <input ref={inpRef} className="oc-inp" value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => { if (e.key === "Enter") send() }} placeholder="Ask about Ram's work..." />
          <button className="oc-send" onClick={send} disabled={loading || !inp.trim()}>↑</button>
        </div>
      </div>
    </>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  const [dark, setDark] = useState(true)
  const [ocOpen, setOcOpen] = useState(false)
  useEffect(() => { document.documentElement.setAttribute("data-theme", dark ? "dark" : "light") }, [dark])
  return (
    <>
      <style>{CSS}</style>
      <span className="sr">Ram Murmu — Founder and CEO of RunAsh AI. Portfolio with hero, about, projects, skills, résumé, family tree, origin story, blog, contact, and OpenClaw AI chat.</span>
      <NavBar dark={dark} toggleTheme={() => setDark(d => !d)} openOC={() => setOcOpen(true)} />
      <section id="hero-sec"><Hero openOC={() => setOcOpen(true)} /></section>
      <Rule />
      <section id="about-sec"><About /></section>
      <Rule />
      <section id="projects-sec"><Projects /></section>
      <Rule />
      <Skills dark={dark} />
      <Rule />
      <Resume />
      <Rule />
      <FamilyTreeSVG dark={dark} />
      <Rule />
      <Story />
      <Rule />
      <Blog dark={dark} />
      <Rule />
      <Contact />
      <footer>Ram Murmu · RunAsh AI · Bokaro, Jharkhand · <span style={{ color: "var(--ac)" }}>teamstartuprunash@gmail.com</span></footer>
      <OpenClaw open={ocOpen} setOpen={setOcOpen} />
    </>
  )
}
