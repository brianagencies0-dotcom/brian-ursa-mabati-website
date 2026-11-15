
import {
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
} from "react-router";

import MainLayout from "./components/layout/MainLayout";
import { structuredData } from "./data/structuredData";
import "./index.css";

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

        <Meta />
        <Links />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>

      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

const Root = () => {
  return <MainLayout />;
};

export default Root;
