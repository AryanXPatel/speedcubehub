# Task Completion Checklist

When completing a task in SpeedCubeHub, follow these steps:

## 1. Code Quality
- [ ] TypeScript compiles without errors
- [ ] No `any` types unless absolutely necessary
- [ ] Types imported from `@/types` where applicable

## 2. Linting
Run ESLint to check for issues:
```bash
npm run lint
```
Fix any reported issues before committing.

## 3. Build Verification
Ensure production build succeeds:
```bash
npm run build
```

## 4. Visual Testing
- [ ] Start dev server: `npm run dev`
- [ ] Check component renders correctly
- [ ] Verify responsive behavior (mobile, tablet, desktop)
- [ ] Test dark mode if applicable

## 5. Internationalization
If adding/modifying text content:
- [ ] Add translation keys to `messages/en.json`
- [ ] Add translation keys to `messages/ar.json` (if Arabic support needed)
- [ ] Use `useTranslations` hook instead of hardcoded strings

## 6. Component Conventions
- [ ] Uses `cn()` for class merging
- [ ] Uses CSS variables for colors (not hardcoded)
- [ ] Uses HugeIcons for icons
- [ ] Follows existing component patterns

## 7. Git Commit
After verifying everything works:
```bash
git add .
git commit -m "descriptive message"
```
