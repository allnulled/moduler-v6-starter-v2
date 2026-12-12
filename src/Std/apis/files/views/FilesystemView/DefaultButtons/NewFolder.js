{
  condition: function (fsview, { syncEventContext }) {
    return syncEventContext.isToolboxEnabled() && fsview.$locals.locationInfo.isDirectory;
  },
  icon: "folder-plus",
  click: async () => {
    const filename = await Std.classes.Dialogs.findByElement(this.$el).answerSubdialog({
      title: "Nueva carpeta",
      template: `<div class="pad_2">
          <div>Nombre de la nueva carpeta:</div>
          <input
            type="text"
            v-model="name"
            v-focus
            v-on:keydown.enter="() => $std.views.DialogView.static.findDialogFrom($el).accept(name)"
            v-on:keydown.esc="() => $std.views.DialogView.static.findDialogFrom($el).close()"
          />
          <div class="pad_top_4">Recuerda que estás en el directorio:</div>
          <input class="border_none" type="text" :value="currentDir" disabled="true" />
        </div>`,
      data: {
        name: "",
        currentDir: this.$locals.location || "(root)",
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