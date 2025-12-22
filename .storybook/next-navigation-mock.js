// Mock implementation of next/navigation for Storybook
const mockRouter = {
  push: (href) => console.log(`[Storybook Router Mock] push(${href})`),
  replace: (href) => console.log(`[Storybook Router Mock] replace(${href})`),
  prefetch: (href) => console.log(`[Storybook Router Mock] prefetch(${href})`),
  back: () => console.log(`[Storybook Router Mock] back()`),
  forward: () => console.log(`[Storybook Router Mock] forward()`),
  refresh: () => console.log(`[Storybook Router Mock] refresh()`),
  pathname: "/",
  query: {},
  asPath: "/",
};

export function useRouter() {
  return mockRouter;
}

export function usePathname() {
  return "/";
}

export function useSearchParams() {
  return new URLSearchParams();
}

export function useParams() {
  return {};
}

