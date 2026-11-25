import Link from "next/link";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="logo" aria-label="Bookstore home">
      <svg
        width="31.039"
        height="23.713"
        viewBox="0 0 31.039 23.713"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M35.941,35.049h0a1.1,1.1,0,0,0-.778.322,1.106,1.106,0,0,0-.327.788V52.815a1.114,1.114,0,0,0,1.112,1.11c2.585.006,6.917.545,9.9,3.672V40.167a1.064,1.064,0,0,0-.148-.566C43.245,35.655,38.532,35.055,35.941,35.049Z"
          transform="translate(-31.193 -35.049)"
          fill="currentColor"
        />
        <path
          d="M167.768 52.814V36.159a1.106 1.106 0 0 0-.327-.788 1.1 1.1 0 0 0-.778-.322h0c-2.591.006-7.3.606-9.757 4.556a1.064 1.064 0 0 0-.153.562V57.6c2.988-3.127 7.32-3.666 9.9-3.672a1.114 1.114 0 0 0 1.115-1.114Z"
          transform="translate(-140.369 -35.048)"
          fill="currentColor"
        />
        <path
          d="M183.489 71.8h-.805v13.926a2.842 2.842 0 0 1-2.832 2.835c-2.193.005-5.809.434-8.369 2.858a26.738 26.738 0 0 1 11.758.227 1.111 1.111 0 0 0 1.359-1.082V72.912a1.112 1.112 0 0 0-1.111-1.112Z"
          transform="translate(-153.561 -67.96)"
          fill="currentColor"
        />
        <path
          d="M1.916 85.726V71.8h-.805A1.112 1.112 0 0 0 0 72.912v17.651a1.111 1.111 0 0 0 1.359 1.082 26.737 26.737 0 0 1 11.758-.227c-2.561-2.424-6.176-2.852-8.369-2.857a2.842 2.842 0 0 1-2.832-2.835Z"
          transform="translate(0 -67.96)"
          fill="currentColor"
        />
      </svg>
      <span>bookstore</span>
    </Link>
  );
}
