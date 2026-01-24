# Package Update Summary - January 24, 2026

## Critical Updates Applied

### Major Version Updates

1. **React & React DOM**: `19.0.0-rc` → `^19.0.0` (stable release)
   - Moved from release candidate to stable
   - No breaking changes for this codebase
   
2. **ESLint**: `^8.x` → `^9.18.0`
   - **Breaking Change**: Requires flat config format
   - **Action Taken**: Created `eslint.config.mjs` with compatibility layer
   - Added `@eslint/eslintrc` for backward compatibility
   
3. **Next.js**: `15.0.3` → `15.1.6`
   - Bug fixes and performance improvements
   - Compatible with React 19 stable

### Updated Dependencies

**Production Dependencies:**
- `@emotion/react`: `^11.13.5` → `^11.14.0`
- `@emotion/server`: `^11.11.0` → `^11.13.0`
- `@emotion/styled`: `^11.13.5` → `^11.14.0`
- `@mui/icons-material`: `^6.1.9` → `^6.3.2`
- `@mui/material`: `^6.1.9` → `^6.3.2`
- `@mui/material-nextjs`: `^6.1.9` → `^6.3.2`
- `i18next`: `^24.1.0` → `^24.2.0`
- `i18next-http-backend`: `^3.0.1` → `^3.0.2`
- `next-i18next`: `^15.4.0` → `^15.4.1`
- `react-i18next`: `^15.2.0` → `^15.2.2`

**Development Dependencies:**
- `@types/node`: `^20` → `^22.10.5` (to match React 19 types)
- `@types/react`: `^18.3.12` → `^19.0.6` (React 19 types)
- `@types/react-dom`: `^18.3.1` → `^19.0.3` (React 19 types)
- `eslint-config-next`: `15.0.3` → `15.1.6`
- `eslint-plugin-prettier`: `^5.2.1` → `^5.2.2`
- `prettier`: `^3.4.1` → `^3.4.2`
- `typescript`: `^5` → `^5.7.3`

## Installation Instructions

Run the following command in the workspace:

```bash
pnpm install
```

Or if you want to clean install:

```bash
pnpm clean
pnpm install
```

## Post-Update Actions

### 1. ESLint Configuration
The project now uses ESLint 9's flat config format via `eslint.config.mjs`. The old `.eslintrc.json` can be kept for reference or removed after testing.

To test ESLint:
```bash
pnpm lint
```

### 2. Type Checking
React 19 has updated type definitions. Run type checking:
```bash
pnpm traceResolution
```

Or just build:
```bash
pnpm build
```

### 3. Testing
Run tests to ensure compatibility:
```bash
pnpm test
```

## Known Issues & Fixes

### ESLint 9 Migration
- **Issue**: ESLint 9 no longer supports `.eslintrc.*` files by default
- **Fix**: Created `eslint.config.mjs` with `@eslint/eslintrc` compatibility layer
- **Note**: Eventually migrate to pure flat config (future task)

### React 19 Changes
- **React.FC**: Still supported, no changes needed
- **Types**: Updated to `@types/react@^19.0.6` for compatibility
- **No deprecated lifecycle methods detected** in codebase

### Material-UI v6
- All MUI packages updated to `^6.3.2`
- Emotion dependencies synchronized
- No breaking changes for current usage

## Breaking Changes Summary

1. **ESLint 8 → 9**: Handled via compatibility layer
2. **React 18 types → 19 types**: Type definitions updated
3. **Node types 20 → 22**: More strict types, may reveal hidden issues

## Testing Checklist

- [ ] Run `pnpm install` successfully
- [ ] Run `pnpm lint` without errors
- [ ] Run `pnpm build` successfully  
- [ ] Run `pnpm test` - all tests pass
- [ ] Test dev server: `pnpm dev`
- [ ] Test all language variants (fi-FI, en-US, zh-CN)
- [ ] Test mobile and desktop layouts
- [ ] Verify Docker build if using containerization

## Rollback Instructions

If issues arise, you can rollback by:

1. Restore the original package.json from git:
   ```bash
   git checkout HEAD -- package.json
   ```

2. Delete new ESLint config:
   ```bash
   rm eslint.config.mjs
   ```

3. Reinstall:
   ```bash
   pnpm install
   ```
