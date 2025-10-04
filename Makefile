lint-fix:
	@echo "Fixing all linting and formatting issues..."
	@npx eslint src --ext .ts,.js --fix
	@npx prettier --write "src/**/*.{ts,js,json}"
	@echo "✅ All fixable issues resolved!"
	@echo "Running final check for remaining issues..."
	@npx eslint src --ext .ts,.js || echo "❌ Some linting issues require manual fixing"