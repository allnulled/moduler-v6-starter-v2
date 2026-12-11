{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isDirectory;
  },
  icon: "folder-plus",
  click: async () => {
    const filename = await Std.classes.Dialogs.findByElement(this.$el).answerSubdialog({
      title: "Nueva carpeta",
      template: `<div class="pad_2">
                  <div>Nombre del nueva carpeta:</div>
                  <input
                    type="text"
                    v-model="name"
                    v-focus
                    v-on:keydown.enter="() => $std.views.DialogView.static.findDialogFrom($el).accept(name)"
                    v-on:keydown.esc="() => $std.views.DialogView.static.findDialogFrom($el).close()"
                  />
                  <div>Recuerda que estás en el directorio:</div>
                  <input type="text" :value="currentDir" disabled="true" />
                </div>`,
      data: {
        name: "",
        currentDir: this.$locals.location || "/",
      },
      layout: "scrollable",
      size: "medium-small",
      buttons: "Nueva carpeta=name|Cancelar@@close",
    });
    if (!filename) return;
    const fullpath = $moduler._joinPaths(this.$locals.location ? [this.$locals.location, filename] : [filename]);
    await this.$locals.fs.writeDirectory(fullpath, "");
    await this.resetLocation();
  },
}