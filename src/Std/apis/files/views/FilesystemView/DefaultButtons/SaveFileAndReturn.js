{
  condition: function (fsview) {
    return fsview.$locals.locationInfo.isFile;
  },
  icon: "save-check",
  click: async () => {
    await this.$locals.fs.writeFile(this.$locals.location, this.$refs.editor_textarea.value);
    this.goUp();
  },
}