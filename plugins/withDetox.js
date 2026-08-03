const { withAppBuildGradle, withSettingsGradle } = require('@expo/config-plugins');

/**
 * Expo config plugin that wires up the native Android hooks Detox needs
 * (test build type, instrumentation runner, the `:detox` local gradle
 * project, and androidTest dependencies).
 * Native android/ios folders are gitignored and regenerated via `expo prebuild`,
 * so these changes must be re-applied on every prebuild via this plugin
 * rather than edited by hand in android/app/build.gradle or settings.gradle.
 *
 * NOTE: `com.wix:detox:+` is NOT a valid remote Maven coordinate for modern
 * Detox (20.x) - it happens to resolve to an unrelated ancient artifact on
 * Maven Central that doesn't contain the real `Detox`/`DetoxConfig` classes.
 * The real Detox Android native module ships as a local Gradle project inside
 * node_modules/detox/android/detox, so it must be `include`d from
 * settings.gradle and depended on via `project(':detox')`.
 */
function withDetox(config) {
  config = withSettingsGradle(config, (config) => {
    let contents = config.modResults.contents;

    if (!contents.includes("include ':detox'")) {
      contents +=
        "\ninclude ':detox'\n" +
        "project(':detox').projectDir = new File(rootProject.projectDir, '../node_modules/detox/android/detox')\n";
    }

    config.modResults.contents = contents;
    return config;
  });

  return withAppBuildGradle(config, (config) => {
    let contents = config.modResults.contents;

    if (!contents.includes("testBuildType System.getProperty('testBuildType'")) {
      contents = contents.replace(
        /defaultConfig\s*{/,
        `defaultConfig {\n        testBuildType System.getProperty('testBuildType', 'debug')\n        testInstrumentationRunner 'androidx.test.runner.AndroidJUnitRunner'\n        missingDimensionStrategy 'detox', 'full'`
      );
    }

    if (!contents.includes("project(':detox')")) {
      contents = contents.replace(
        /dependencies\s*{/,
        `dependencies {\n    androidTestImplementation(project(':detox'))\n    androidTestImplementation 'androidx.test:runner:1.6.2'\n    androidTestImplementation 'androidx.test:rules:1.6.1'\n    androidTestImplementation 'androidx.test:core:1.6.1'\n    androidTestImplementation 'androidx.test:monitor:1.7.2'`
      );
    }

    config.modResults.contents = contents;
    return config;
  });
}

module.exports = withDetox;
