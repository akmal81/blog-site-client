This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



#### dark Mode installation
    --npm install next-themes
    --create provider=>ThemeProvider.tsx
    --warp the app=>layout.tsx with ThemeProvider.tsx
    -- HydrationWarning
    -- toggle button
        crate component=>layout=>ModeToggle.tsx
        add dropdown menu => npx shadcn@latest add dropdown-menu

#### Understanding loading.js and error.js files
    --about=> loading.tsx and error.tsx
    --loading
     -- create AboutLoading() function in loading.tsx
     -- in AboutPage add a promis callback with settimeout function

    --error
        -- about=> error.tsx
    (note: if use useeffect hook componenet in next must user "use client")

#### Hierarchy of loading.js, error.js and behavior of loading.js in production build

--<layout>
    <ErrorBoundary>
        <suspence fallback{loading}>
            <page.tsx>
        </suspence>
    </ErrorBoundary>
--</layout>

-- rendaring & build

#### Understanding the difference between static and dynamic builds
○  (Static)  prerendered as static content
ƒ  (Dynamic)  server-rendered on demand


#### Lets talk about "use client"

--what is "use client" does?
-- when to use "use client"
    --  react hook (usestate, useEffect)
    -- onClick
    -- onSubmit

    ### App Router
        --> server component
        |
        |
        -->"use client" => client component

        try to keep hierar order in serve site and lower oreder componenet in use client if needed


#### Exploring the current implementation limitation for multiple layout
install sidebar  from shadcn
route 

#### 07-Implementing multiple layout using Route Groups

(routeGroup)

#### 08 Understanding the parallel route using an example


#### 09 Understanding the parallel route using an example
parallel route
default.js file
partial rendaring

module


module 33
cookies(); to get cookies from browser
create service => user.service.ts 
create .env
crate env.ts 
next.config.ts
T3 OSS NEXT pagkage
ZOD
proxy.ts (start first)

//* No Dynamic and No { cache: no-store } : SSG -> Static Page
//* { cache: no-store } : SSR -> Dynamic Page
//* next: { revalidate: 10 } : ISR -> Mix between static and dynamic
new URL()
 //? adding key value pair
            url.searchParams.append("Key", "value")
