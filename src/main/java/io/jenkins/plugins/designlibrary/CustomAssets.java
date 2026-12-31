package io.jenkins.plugins.designlibrary;

import edu.umd.cs.findbugs.annotations.NonNull;
import hudson.Extension;

@Extension
public class CustomAssets extends UISample {

    @Override
    public String getIconFileName() {
        return "symbol-code-slash-outline plugin-ionicons-api";
    }

    @Override
    public @NonNull String getDisplayName() {
        return "Custom CSS and JavaScript";
    }

    @Override
    public String getDescription() {
        return "Choose how to load styles and scripts in a Jenkins plugin view.";
    }

    @Override
    public Category getCategory() {
        return Category.PATTERN;
    }

    @Extension
    public static final class DescriptorImpl extends UISampleDescriptor {}
}
