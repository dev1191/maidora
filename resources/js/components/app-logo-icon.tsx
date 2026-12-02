import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M5 16.5L18 6L31 16.5V29C31 30.1046 30.1046 31 29 31H7C5.89543 31 5 30.1046 5 29V16.5Z"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M18 14L19.45 17.55L23 19L19.45 20.45L18 24L16.55 20.45L13 19L16.55 17.55L18 14Z"
                fill="currentColor"
            />
        </svg>
    );
}
