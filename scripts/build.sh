#!/bin/bash

# Magic Remote - Production Build Script
# This script builds the app for production release

set -e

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

# Function to show usage
show_usage() {
    echo "Usage: $0 [OPTIONS]"
    echo ""
    echo "Options:"
    echo "  -p, --platform PLATFORM    Build for specific platform (android|ios|both)"
    echo "  -t, --type TYPE            Build type (debug|release)"
    echo "  -c, --clean                Clean build before building"
    echo "  -h, --help                 Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 --platform android --type release"
    echo "  $0 --platform ios --type release"
    echo "  $0 --platform both --type release --clean"
}

# Default values
PLATFORM="both"
BUILD_TYPE="release"
CLEAN_BUILD=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -p|--platform)
            PLATFORM="$2"
            shift 2
            ;;
        -t|--type)
            BUILD_TYPE="$2"
            shift 2
            ;;
        -c|--clean)
            CLEAN_BUILD=true
            shift
            ;;
        -h|--help)
            show_usage
            exit 0
            ;;
        *)
            print_error "Unknown option: $1"
            show_usage
            exit 1
            ;;
    esac
done

# Validate platform
if [[ "$PLATFORM" != "android" && "$PLATFORM" != "ios" && "$PLATFORM" != "both" ]]; then
    print_error "Invalid platform: $PLATFORM. Must be android, ios, or both"
    exit 1
fi

# Validate build type
if [[ "$BUILD_TYPE" != "debug" && "$BUILD_TYPE" != "release" ]]; then
    print_error "Invalid build type: $BUILD_TYPE. Must be debug or release"
    exit 1
fi

print_status "Building Magic Remote for $PLATFORM ($BUILD_TYPE)"

# Clean build if requested
if [[ "$CLEAN_BUILD" == true ]]; then
    print_status "Cleaning build..."
    npm run clean
    if [[ "$PLATFORM" == "android" || "$PLATFORM" == "both" ]]; then
        npm run clean:android
    fi
    if [[ "$PLATFORM" == "ios" || "$PLATFORM" == "both" ]]; then
        npm run clean:ios
    fi
fi

# Build function for Android
build_android() {
    print_status "Building Android app..."
    
    # Generate bundle
    print_status "Generating Android bundle..."
    npm run bundle:android
    
    # Build APK
    if [[ "$BUILD_TYPE" == "release" ]]; then
        print_status "Building Android release APK..."
        npm run build:android
        print_success "Android release APK built successfully"
        
        # Build AAB for Play Store
        print_status "Building Android App Bundle (AAB)..."
        cd android && ./gradlew bundleRelease && cd ..
        print_success "Android App Bundle (AAB) built successfully"
    else
        print_status "Building Android debug APK..."
        npm run build:android:debug
        print_success "Android debug APK built successfully"
    fi
}

# Build function for iOS
build_ios() {
    if [[ "$OSTYPE" != "darwin"* ]]; then
        print_warning "iOS builds are only supported on macOS"
        return
    fi
    
    print_status "Building iOS app..."
    
    # Generate bundle
    print_status "Generating iOS bundle..."
    npm run bundle:ios
    
    # Build for archive
    if [[ "$BUILD_TYPE" == "release" ]]; then
        print_status "Building iOS release archive..."
        npm run build:ios
        print_success "iOS release archive built successfully"
        print_warning "Open Xcode to distribute the app: xed -b ios"
    else
        print_status "Building iOS debug..."
        cd ios && xcodebuild -workspace MagicRemote.xcworkspace -scheme MagicRemote -configuration Debug -destination generic/platform=iOS build && cd ..
        print_success "iOS debug build completed successfully"
    fi
}

# Main build function
main() {
    echo "=========================================="
    echo "Magic Remote - Production Build"
    echo "=========================================="
    echo "Platform: $PLATFORM"
    echo "Build Type: $BUILD_TYPE"
    echo "Clean Build: $CLEAN_BUILD"
    echo "=========================================="
    
    # Check if we're in the right directory
    if [[ ! -f "package.json" ]]; then
        print_error "package.json not found. Please run this script from the project root."
        exit 1
    fi
    
    # Install dependencies if needed
    if [[ ! -d "node_modules" ]]; then
        print_status "Installing dependencies..."
        npm install
    fi
    
    # Build based on platform
    if [[ "$PLATFORM" == "android" || "$PLATFORM" == "both" ]]; then
        build_android
    fi
    
    if [[ "$PLATFORM" == "ios" || "$PLATFORM" == "both" ]]; then
        build_ios
    fi
    
    echo ""
    echo "=========================================="
    print_success "Build completed successfully!"
    echo "=========================================="
    echo ""
    
    # Show output locations
    if [[ "$PLATFORM" == "android" || "$PLATFORM" == "both" ]]; then
        echo "Android outputs:"
        echo "  - APK: android/app/build/outputs/apk/release/app-release.apk"
        echo "  - AAB: android/app/build/outputs/bundle/release/app-release.aab"
    fi
    
    if [[ "$PLATFORM" == "ios" || "$PLATFORM" == "both" ]]; then
        if [[ "$OSTYPE" == "darwin"* ]]; then
            echo "iOS outputs:"
            echo "  - Archive: ios/MagicRemote.xcarchive"
            echo "  - Bundle: ios/main.jsbundle"
        fi
    fi
}

# Run main function
main "$@"
