Std.classes.ViewsRegistry.set("FilesystemView", {
  name: "FilesystemView",
  template: $compiler.inject.string("@/src/Std/apis/files/views/FilesystemView/FilesystemView.view.html"),
  props: {
    options: {
      type: Object,
      default: () => ({}),
    },
    driver: {
      type: Object,
      default: () => null,
    }
  },
  created() {
    $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.created" });
    this.$locals = Object.assign({
      mode: "explorer", // also: "file selector", "files selector", "directory selector",
      location: false, // 
      selected: [],
      buttons: {
        top: {
          head: [],
          tail: [],
        },
        bottom: {
          head: [],
          tail: [],
        },
        left: {
          head: [],
          tail: [],
        },
        right: {
          head: [{
            condition: function(fsview) {
              return true;
            },
            icon: "menu",
            click: Std.functions.noop,
          }, {
            condition: function(fsview) {
              return fsview.$locals.locationInfo.isDirectory;
            },
            icon: "file-plus-corner",
            click: async () => {
              const filename = await Std.classes.Dialogs.findByElement(this.$el).answerSubdialog({
                title: "Nuevo fichero",
                template: `<div class="pad_2">
                  <div>Nombre del nuevo fichero:</div>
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
                size: "small",
                buttons: "Nuevo fichero=name|Cancelar@@close",
              });
              if(!filename) return;
              const fullpath = $moduler._joinPaths(this.$locals.location ? [this.$locals.location, filename] : [filename]);
              await this.$locals.fs.writeFile(fullpath, "");
              await this.resetLocation();
            },
          }, {
            condition: function(fsview) {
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
                size: "small",
                buttons: "Nueva carpeta=name|Cancelar@@close",
              });
              if(!filename) return;
              const fullpath = $moduler._joinPaths(this.$locals.location ? [this.$locals.location, filename] : [filename]);
              await this.$locals.fs.writeDirectory(fullpath, "");
              await this.resetLocation();
            },
          }, {
            condition: function(fsview) {
              return fsview.$locals.locationInfo.isFile;
            },
            icon: "save",
            click: async () => {
              await this.$locals.fs.writeFile(this.$locals.location, this.$refs.editor_textarea.value);
              this.goUp();
            },
          }, {
            condition: function(fsview) {
              return fsview.$locals.locationInfo.isFile;
            },
            icon: "x",
            click: () => this.goUp(),
          }],
          tail: [],
        },
      },
    }, this.options);
    if(this.driver) {
      this.$locals.fs = this.driver;
    } else {
      Std.classes.IdbFilesystem.onGloballyMounted.then(idbfs => {
        this.$locals.fs = idbfs;
        this.setLocation(null);
        return idbfs;
      });
    }
  },
  methods: {
    refreshView(resetLocation = false) {
      $compiler.inject.template("@/src/Std/snippets/methodLog.js", { name: "Std.views.FilesystemView.methods.refreshView" });
      this.$forceUpdate(true);
      this.$refs.locationBar?.refreshView();
      this.$refs.top?.refreshView();
      this.$refs.bottom?.refreshView();
      this.$refs.left?.refreshView();
      this.$refs.right?.refreshView();
    },
    resetLocation() {
      return this.setLocation(this.$locals.location);
    },
    getFilenameFromPath(filepath) {
      return filepath.split("/").pop();
    },
    toggleSelected(fullpath, index = -1, event) {
      if(event) event.stopPropagation();
      const pos = this.$locals.selected.indexOf(fullpath);
      if(pos === -1) {
        this.$locals.selected.push(fullpath);
      } else {
        this.$locals.selected.splice(pos, 1);
      }
      if(index === -1) {
        this.refreshView();
      } else {
        this.synchronizeFilesTableButton(index);
      }
    },
    async deleteNode(filepath, filetype, event) {
      if(event) event.stopPropagation();
      await (filetype === "file" ? this.$locals.fs.try.deleteFile(filepath) : this.$locals.fs.try.deleteDirectory(filepath));
      return await this.resetLocation();
    },
    goUp() {
      const upperDir = $moduler._joinPaths(this.$locals.location ? [this.$locals.location, ".."] : []);
      return this.setLocation(upperDir || null);
    },
    appendLocation(fragment) {
      const currentLocation = this.$locals.location || "";
      const target = currentLocation ? currentLocation + "/" + fragment : fragment;
      return this.setLocation(target);
    },
    async setLocation(newLocation) {
      let isFile, isDirectory, children, content;
      const previousLocation = this.$locals.location;
      children = await this.$locals.fs.try.readDirectory(newLocation, true);
      if(Array.isArray(children)) {
        isDirectory = true;
        isFile = false;
        content = false;
        children = children.sort((a,b) => {
          Carpetas_antes:
          if(a.type !== b.type) {
            return a.type !== "file" ? -1 : 1;
          }
          Orden_alfabetico:
          if(a.path > b.path) {
            return 1;
          } else {
            return -1;
          }
        });
      } else {
        content = await this.$locals.fs.try.readFile(newLocation);
        if(typeof content !== "string") {
          throw new Error(`Location was not identified as directory or file: «${newLocation}»`);
        }
        isFile = true;
        isDirectory = false;
        children = false;
      }
      Object.assign(this.$locals, {
        location: newLocation,
        locationInfo: {
          isFile,
          isDirectory,
          children,
          content,
        }
      });
      Se_pierden_los_selected_si_es_diff: {
        if(previousLocation !== newLocation) {
          this.$locals.selected = [];
        }
      }
      return await this.refreshView();
    },
    synchronizeFilesTableButton(index) {
      this.$refs.files_table.children[index].querySelector(".files_table_button").classList.toggle("selected");
    },
    synchronizeLocationBarText() {
      this.$refs.locationBar?.refreshView();
    }
  },
  static: {
    
  }
})