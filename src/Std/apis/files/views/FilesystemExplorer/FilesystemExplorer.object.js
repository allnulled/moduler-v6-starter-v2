Std.classes.ViewsRegistry.set("FilesystemExplorer", {
  name: "FilesystemExplorer",
  template: $compiler.inject.string("@/src/Std/apis/files/views/FilesystemExplorer/FilesystemExplorer.view.html"),
  props: {
    dynamicView: {
      type: Object,
      required: true,
    },
  },
})