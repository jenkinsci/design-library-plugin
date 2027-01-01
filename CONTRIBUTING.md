# Contributing samples

A sample should help a plugin developer decide when to use a component, try it, and copy working code into their own view.
Start with the [Buttons page](src/main/resources/io/jenkins/plugins/designlibrary/Buttons/index.jelly) and its [messages](src/main/resources/io/jenkins/plugins/designlibrary/Buttons/index.properties).

## Add or improve an example

1. Find the component under [the sample views](src/main/resources/io/jenkins/plugins/designlibrary).
   For a new page, follow [Buttons.java](src/main/java/io/jenkins/plugins/designlibrary/Buttons.java).
   Register both the `UISample` and its `UISampleDescriptor` with `@Extension`, then create `index.jelly` and `index.properties` in a directory named after the Java class.
2. Explain which problem the example solves and when to choose it.
   For example, use just one primary button per page so the main action stands out.
   Put the title and guidance in `index.properties` and reference them from `s:section`.
3. Pair a working preview with the code that produces it.
   Keep the snippet small enough to copy and include any required namespaces or dependencies in the guidance.
   When a major feature changes the recommended approach, update the first example and any relevant [home page cards](src/main/resources/io/jenkins/plugins/designlibrary/Home/index.jelly).

Inside `s:layout`, use the [sample tags](src/main/resources/lib/samples) to group the preview and source together.

```xml
<s:section title="${%primary}" description="${%primary.description}">
  <s:group>
    <s:preview>
      <button class="jenkins-button jenkins-button--primary">Primary</button>
    </s:preview>
    <s:code file="primary.jelly" />
  </s:group>
</s:section>
```

## Show copyable source

- For a short snippet, use `<s:code code="&lt;span&gt;Hello&lt;/span&gt;" />`.
  Escape angle brackets as `&lt;` and `&gt;`. Write `$${it.displayName}` in the Jelly source to display the literal expression `${it.displayName}`.
- For longer examples, put the unescaped source in `src/main/webapp/<ClassName>/`.
  In the example above, `s:code` reads [Buttons/primary.jelly](src/main/webapp/Buttons/primary.jelly) on the server.
  The preview is rendered separately, so update both when changing the example.
- For runnable JavaScript, put the function in a separate file and name it in `callback`.
  For example, `<s:code language="javascript" file="alert.js" callback="showAlert" />` displays [Dialogs/alert.js](src/main/webapp/Dialogs/alert.js) on the Dialogs page and lets **Execute code** call `showAlert`.

## Check your changes

Run `mvn hpi:run` and open the [local Design Library](http://localhost:8080/jenkins/design-library/).
Try the preview, copy its source, and check that the code reproduces the example.
Check the guidance and snippet in the Markdown view too, for example `/jenkins/design-library/buttons.md`.
Run `mvn clean verify` before submitting your pull request.
