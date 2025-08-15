# Magic Remote - Makefile
# Convenient shortcuts for development and build tasks

.PHONY: help install setup clean test lint build run-android run-ios doctor info

# Default target
help:
	@echo "Magic Remote - Available Commands"
	@echo "=================================="
	@echo ""
	@echo "Development:"
	@echo "  install     - Install dependencies"
	@echo "  setup       - Run complete setup script"
	@echo "  start       - Start Metro bundler"
	@echo "  run-android - Run on Android"
	@echo "  run-ios     - Run on iOS"
	@echo ""
	@echo "Testing & Quality:"
	@echo "  test        - Run tests"
	@echo "  test-watch  - Run tests in watch mode"
	@echo "  test-coverage - Run tests with coverage"
	@echo "  lint        - Run ESLint"
	@echo "  lint-fix    - Fix ESLint issues"
	@echo ""
	@echo "Building:"
	@echo "  build-android - Build Android release"
	@echo "  build-ios     - Build iOS release"
	@echo "  build-both    - Build both platforms"
	@echo "  bundle-android - Generate Android bundle"
	@echo "  bundle-ios     - Generate iOS bundle"
	@echo ""
	@echo "Maintenance:"
	@echo "  clean       - Clean all build artifacts"
	@echo "  clean-android - Clean Android build"
	@echo "  clean-ios   - Clean iOS build"
	@echo "  pod-install - Install iOS CocoaPods"
	@echo "  pod-update  - Update iOS CocoaPods"
	@echo ""
	@echo "Utilities:"
	@echo "  doctor      - Check React Native environment"
	@echo "  info        - Display React Native info"
	@echo "  metro-reset - Reset Metro cache"

# Installation and Setup
install:
	@echo "Installing dependencies..."
	npm install

setup:
	@echo "Running setup script..."
	./scripts/setup.sh

# Development
start:
	@echo "Starting Metro bundler..."
	npm start

run-android:
	@echo "Running on Android..."
	npm run android

run-android-device:
	@echo "Running on Android..."
	 npm run android:device

run-ios:
	@echo "Running on iOS..."
	npm run ios

# Testing and Quality
test:
	@echo "Running tests..."
	npm test

test-watch:
	@echo "Running tests in watch mode..."
	npm run test:watch

test-coverage:
	@echo "Running tests with coverage..."
	npm run test:coverage

lint:
	@echo "Running ESLint..."
	npm run lint

lint-fix:
	@echo "Fixing ESLint issues..."
	npm run lint:fix

# Building
build-android:
	@echo "Building Android release..."
	./scripts/build.sh --platform android --type release

build-ios:
	@echo "Building iOS release..."
	./scripts/build.sh --platform ios --type release

build-both:
	@echo "Building both platforms..."
	./scripts/build.sh --platform both --type release

build-android-debug:
	@echo "Building Android debug..."
	./scripts/build.sh --platform android --type debug

build-ios-debug:
	@echo "Building iOS debug..."
	./scripts/build.sh --platform ios --type debug

bundle-android:
	@echo "Generating Android bundle..."
	npm run bundle:android

bundle-ios:
	@echo "Generating iOS bundle..."
	npm run bundle:ios

# Maintenance
clean:
	@echo "Cleaning all build artifacts..."
	npm run clean

clean-android:
	@echo "Cleaning Android build..."
	npm run clean:android

clean-ios:
	@echo "Cleaning iOS build..."
	npm run clean:ios

pod-install:
	@echo "Installing iOS CocoaPods..."
	npm run pod:install

pod-update:
	@echo "Updating iOS CocoaPods..."
	npm run pod:update

# Utilities
doctor:
	@echo "Checking React Native environment..."
	npm run doctor

info:
	@echo "Displaying React Native info..."
	npm run info

metro-reset:
	@echo "Resetting Metro cache..."
	npm run metro:reset

# Quick development workflow
dev: install start

dev-android: install run-android

dev-ios: install run-ios

# Production build workflow
prod-build: clean build-both

prod-android: clean build-android

prod-ios: clean build-ios

# Quick setup for new developers
new-dev: setup dev

# CI/CD helpers
ci-install: install
ci-test: test
ci-lint: lint
ci-build-android: build-android
ci-build-ios: build-ios
