import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";

import {
    HeadContent,
    Scripts,
    createRootRoute,
    Link,
} from "@tanstack/react-router";

import { Toaster } from "@/components/ui/toast";
import appCss from "@/styles/global.css?url";

export const Route = createRootRoute({
    head: () => ({
        meta: [
            {
                charSet: "utf-8",
            },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1",
            },
            {
                title: "TanStack Start Starter",
            },
        ],
        links: [
            {
                rel: "stylesheet",
                href: appCss,
            },
        ],
    }),
    shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>

            <body>
                <nav>
                    <Link to="/rhf-mantine">Mantine + RHF</Link>
                    <Link to="/ant-design">AntD</Link>
                    <Link to="/tanstack-shadcn">Tanstack + Shadcn</Link>
                </nav>

                {children}

                <Toaster />

                <TanStackDevtools
                    config={{
                        position: "bottom-right",
                    }}
                    plugins={[
                        {
                            name: "Tanstack Router",
                            render: <TanStackRouterDevtoolsPanel />,
                        },
                    ]}
                />
                <Scripts />
            </body>
        </html>
    );
}
