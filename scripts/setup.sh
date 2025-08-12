#!/bin/bash

# Magic Remote - Development Setup Script
# This script sets up the development environment for the React Native app

set -e

echo "🚀 Setting up Magic Remote development environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    print_status "Checking Node.js installation..."
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js >= 18"
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2)
    print_success "Node.js version: $NODE_VERSION"
    
    # Check if version is >= 18
    if [[ $(echo "$NODE_VERSION" | cut -d'.' -f1) -lt 18 ]]; then
        print_warning "Node.js version $NODE_VERSION is below recommended version 18"
    fi
}

# Check if npm is installed
check_npm() {
    print_status "Checking npm installation..."
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed"
        exit 1
    fi
    
    NPM_VERSION=$(npm -v)
    print_success "npm version: $NPM_VERSION"
}

# Check if React Native CLI is available
check_react_native() {
    print_status "Checking React Native CLI..."
    if ! npx react-native --version &> /dev/null; then
        print_warning "React Native CLI not found globally, will use npx"
    else
        RN_VERSION=$(npx react-native --version)
        print_success "React Native CLI version: $RN_VERSION"
    fi
}

# Install dependencies
install_dependencies() {
    print_status "Installing npm dependencies..."
    npm install
    print_success "Dependencies installed successfully"
}

# Setup iOS (macOS only)
setup_ios() {
    if [[ "$OSTYPE" == "darwin"* ]]; then
        print_status "Setting up iOS dependencies..."
        
        # Check if CocoaPods is installed
        if ! command -v pod &> /dev/null; then
            print_warning "CocoaPods not found. Installing..."
            sudo gem install cocoapods
        fi
        
        # Install iOS dependencies
        cd ios && pod install && cd ..
        print_success "iOS dependencies installed successfully"
    else
        print_warning "Skipping iOS setup (not on macOS)"
    fi
}

# Setup Android
setup_android() {
    print_status "Checking Android setup..."
    
    # Check if ANDROID_HOME is set
    if [[ -z "$ANDROID_HOME" ]]; then
        print_warning "ANDROID_HOME environment variable is not set"
        print_warning "Please set ANDROID_HOME to your Android SDK location"
    else
        print_success "ANDROID_HOME is set to: $ANDROID_HOME"
    fi
    
    # Check if Android SDK tools are available
    if [[ -f "$ANDROID_HOME/tools/bin/sdkmanager" ]] || [[ -f "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" ]]; then
        print_success "Android SDK tools found"
    else
        print_warning "Android SDK tools not found. Please install Android Studio"
    fi
}

# Create necessary directories
create_directories() {
    print_status "Creating necessary directories..."
    mkdir -p android/app/src/main/assets
    print_success "Directories created"
}

# Run environment check
run_doctor() {
    print_status "Running React Native environment check..."
    npx react-native doctor
}

# Main setup function
main() {
    echo "=========================================="
    echo "Magic Remote - Development Setup"
    echo "=========================================="
    
    check_node
    check_npm
    check_react_native
    install_dependencies
    setup_ios
    setup_android
    create_directories
    run_doctor
    
    echo ""
    echo "=========================================="
    print_success "Setup completed successfully!"
    echo "=========================================="
    echo ""
    echo "Next steps:"
    echo "1. Start Metro bundler: npm start"
    echo "2. Run on Android: npm run android"
    echo "3. Run on iOS: npm run ios (macOS only)"
    echo ""
    echo "For more information, see README.md"
}

# Run main function
main "$@"
