lint-fix:
	@echo "🔧 Fixing all linting and formatting issues..."
	@echo "📦 Adding .js extensions to relative imports..."
	@npm run fix-imports
	@echo "🔍 Fixing ESLint issues..."
	@npx eslint src --ext .ts,.js --fix
	@echo "💄 Formatting with Prettier..."
	@npx prettier --write "src/**/*.{ts,js,json}"
	@echo "✅ All fixable issues resolved!"
	@echo "🏁 Running final check for remaining issues..."
	@npx eslint src --ext .ts,.js || echo "❌ Some linting issues require manual fixing"

dev:
	@npm run dev

build:
	@npm run build

start:
	@npm run start

