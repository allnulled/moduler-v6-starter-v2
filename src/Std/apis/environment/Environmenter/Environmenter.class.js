class Environmenter {
  /**
   * 
   * # Std.classes.Environmenter
   * 
   * - Es una clase global no instanciable.
   * - Tiene 2 propiedades estáticas:
   *    - isBrowser:Boolean
   *    - isNodejs:Boolean
   * 
   */
  static configurations = {
    maxMobileScreenWidth: 546,
  };
  static {
    $moduler.toolkit.makeClass([
      Std.interfaces.EnvironmenterInterface,
    ], this);
    Browser_environmentals: {
      this.browser.isLocalhost = this.isBrowser && ["localhost", "127.0.0.1"].includes(window.location.hostname);
      this.browser.isGithubPages = this.isBrowser && (/\.github\.io$/i).test(window.location.hostname);
      this.browser.isDesktop = () => this.isBrowser && window.innerWidth > this.configurations.maxMobileScreenWidth;
      this.browser.isGoogleChrome = () => this.isBrowser && navigator.userAgent.includes("Chrome");
      this.browser.isFirefox = () => this.isBrowser && navigator.userAgent.includes("Firefox");
      this.browser.isMobileByCurrentWidth = () => this.isBrowser && window.innerWidth <= this.configurations.maxMobileScreenWidth;
      this.browser.isMobileByInitialWidth = this.isBrowser && this.browser.isMobileByCurrentWidth();
    }
    Nodejs_environmentals: {
      this.nodejs.isWindows = this.isNodejs && require("os").platform === "win32";
      this.nodejs.isLinux = this.isNodejs && require("os").platform === "linux";
    }
  }
}