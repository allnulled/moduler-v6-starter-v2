{
  async detokenize({ token, state, index, compiler}) {
    const innerCode = state.input.source.slice(...token.innerLocation);
    const innerParameters = state.constructor.evaluateJs(`return [${innerCode}];`);
    const targetFileBrute = innerParameters[0];
    const compilation = await compiler.cloneForFile(state.input.file.path)._compileFile(targetFileBrute);
    const currentChannel = state.memory.fileChannel;
    const subChannels = Object.keys(compilation.out.channel).filter(id => id !== currentChannel);
    // const superChannels = Object.keys(state.output.channel);
    Iterating_subchannels:
    for(let index=0; index<subChannels.length; index++) {
      const subchannelId = subChannels[index];
      if(subchannelId === currentChannel) continue Iterating_subchannels;
      const subchannel = compilation.out.channel[subchannelId];
      state.appendToChannel(subchannelId, subchannel.content);
    }
    const replacement = currentChannel in compilation.out.channel ? compilation.out.channel[currentChannel].content : "";
    return { token, replacedBy: replacement };
  }
}