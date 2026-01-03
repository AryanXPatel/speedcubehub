# Suggested Commands for SpeedCubeHub

## Development Commands (npm)
```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## System Commands (Windows - Git Bash/MINGW64)
```bash
# File system
ls               # List directory contents
ls -la           # List with details and hidden files
cd <path>        # Change directory
pwd              # Print working directory
cat <file>       # View file contents
mkdir <dir>      # Create directory
rm <file>        # Remove file
rm -rf <dir>     # Remove directory recursively

# Searching
grep -r "text" . # Search for text in files
find . -name "*.tsx"  # Find files by name pattern

# Git
git status       # Check repository status
git add .        # Stage all changes
git commit -m "message"  # Commit changes
git push         # Push to remote
git pull         # Pull from remote
git branch       # List branches
git checkout -b <branch>  # Create and switch to branch
```

## Package Management
```bash
npm install <package>      # Add dependency
npm install -D <package>   # Add dev dependency
npm uninstall <package>    # Remove dependency
npx shadcn@latest add <component>  # Add shadcn component
```
