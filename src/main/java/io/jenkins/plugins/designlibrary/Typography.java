package io.jenkins.plugins.designlibrary;

import hudson.Extension;

@Extension
public class Typography extends UISample {
    @Override
    public String getIconFileName() {
        return "symbol-text-outline plugin-ionicons-api";
    }

    @Override
    public String getDescription() {
        return "Use headings, supporting text and emphasis to make a page easier to scan.";
    }

    @Override
    public Category getCategory() {
        return Category.PATTERN;
    }

    @Extension
    public static final class DescriptorImpl extends UISampleDescriptor {}
}
