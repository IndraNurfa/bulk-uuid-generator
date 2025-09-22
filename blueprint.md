# Project Blueprint: Bulk UUID v4 Generator

## Project Overview
This project is a Next.js application designed to be a utility for generating Universal Unique Identifiers (UUIDs) of version 4 in bulk. It allows users to specify the quantity of UUIDs they need (up to 100,000) and then provides convenient options to copy the generated UUIDs to the clipboard or download them as a plain text file or a CSV file. The application prioritizes a clean, modern, performant, and accessible user interface, ensuring a positive user experience across various devices.

## Current Features (Implemented)

### Core Functionality
*   **UUID v4 Generation**: Generates UUIDs adhering to version 4 specifications using the `uuid` package.
*   **Quantity Input**: Users can specify the number of UUIDs to generate via a number input field (min: 1, max: 100,000).
*   **Generate Button**: Triggers the UUID generation process.
*   **Loading Indicator**: A visual spinner and text indicate when UUIDs are being generated for better UX.
*   **UUID Preview Display**: A `textarea` displays a preview of the first 100 generated UUIDs. A message informs the user if more UUIDs were generated than displayed.
*   **Copy to Clipboard**: A button allows users to copy all generated UUIDs to their clipboard, with each UUID on a new line.
*   **Copy Success Feedback**: A temporary "Copied to clipboard!" message provides visual confirmation after a successful copy operation.
*   **Download as TXT**: A button to download all generated UUIDs as a `.txt` file, with each UUID on a new line.
*   **Download as CSV**: A button to download all generated UUIDs as a `.csv` file, with each UUID in its own row (single column), enclosed in double quotes.
*   **Input Validation**: Ensures the quantity input is a valid positive integer within the specified range, displaying an error message if not.
*   **Error Handling**: User-friendly error messages for invalid input, failed copy operations, or missing UUIDs for download/copy.

### Design and Styling
*   **Typography**: Uses "Roboto Flex" from Google Fonts as the primary sans-serif font for a modern and highly readable aesthetic, configured in `src/app/layout.tsx` and applied via `src/app/globals.css`.
*   **Color Palette**: Utilizes a combination of Tailwind CSS's default gray, blue, green, and red shades for a balanced and functional interface, providing good contrast for both light and dark modes.
*   **Layout**: A centered, responsive layout using Flexbox and Tailwind CSS utilities (`flex`, `justify-center`, `items-center`, `p-4`, `max-w-lg`, `w-full`).
*   **Components Styling**:
    *   **Card-like Container**: The main generator UI is housed within a `div` with `bg-white`, `shadow-xl`, `rounded-lg`, and `p-6/p-8` for a lifted, modern appearance.
    *   **Buttons**: Styled with distinct background colors (`bg-blue-600`, `bg-green-600`, `bg-purple-600`, `bg-red-600`), hover effects, focus rings, `shadow-md`, `rounded-md`, and appropriate padding for clear interactivity. Icons are embedded in buttons for enhanced understanding.
    *   **Input Field**: Clean design with `border`, `rounded-md`, `shadow-sm`, and clear focus states.
    *   **Textarea**: Read-only, `rounded-md`, `border`, and `font-mono` for displaying UUIDs.
*   **Responsiveness**: Uses Tailwind CSS breakpoints (`md:`) to adjust layout and element sizing for different screen sizes, ensuring mobile-friendliness.
*   **Dark Mode Support**: Basic dark mode styling is inherited from the global CSS setup.
*   **Visual Feedback**:
    *   "Generating..." text with a spinning SVG icon during UUID generation.
    *   Temporary "Copied to clipboard!" message that animates (via `animate-bounce` and `setTimeout`) after successful copy.
*   **Accessibility (A11Y)**:
    *   Semantic HTML elements (`label`, `input`, `button`, `h1`, `h2`, `p`, `div`).
    *   `sr-only` class for visually hidden labels to improve screen reader experience.
    *   `aria-label` attributes for inputs.
    *   `disabled` states for buttons during loading or when no UUIDs are present.
    *   Emphasis on color contrast through chosen Tailwind classes.
    *   `focus:ring` utilities for clear keyboard focus indicators.

## Plan for Next Steps (No current pending changes)
All previously discussed features for the UUID generator have been implemented. The application is now functional, styled according to our discussions, and adheres to the specified design and accessibility guidelines.

### Future Considerations (Not yet planned for implementation)
*   Option for different UUID versions (v1, v3, v5).
*   Advanced formatting options (e.g., uppercase, lowercase, no hyphens).
*   Ability to add custom prefixes/suffixes.
*   More robust loading feedback for extremely large generation quantities (e.g., progress bar).
*   Themed icon library (e.g., Lucide, Feather) for consistency.
*   More sophisticated animation and visual effects for interactivity (e.g., button press feedback).
